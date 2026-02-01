<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12">
        <h2 class="text-center my-4">Popis Koktela</h2>

        <v-text-field
          v-model="searchQuery"
          label="Pretraži po imenu ili sastojcima..."
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          clearable
          class="mb-6"
        ></v-text-field>

        <v-row>
          <v-col
            v-for="cocktail in paginatedCocktails"
            :key="cocktail.id"
            cols="12"
            md="6"
            lg="4"
          >
            <CocktailCard 
            :cocktail="cocktail" 
            @edit="startEdit" 
            @delete="deleteCocktail" 
          />
      </v-col>
    </v-row> </v-col> </v-row>

    <v-pagination
      v-model="page"
      :length="pageCount"
      color="primary"
      class="my-4"
    ></v-pagination>

    <v-row justify="center">
      <v-col cols="12">
        <h2 class="text-center my-4">{{ isEditing ? 'Uredi Koktel' : 'Dodaj Koktel' }}</h2>
        <v-form @submit.prevent="submitForm"> <v-text-field label="Ime" v-model="newCocktail.name" class="mb-3"></v-text-field>
          <v-textarea label="Sastojci" v-model="newCocktail.ingredients" class="mb-3"></v-textarea>
          <v-textarea label="Priprema" v-model="newCocktail.preparation" class="mb-3"></v-textarea>
  
          <v-btn type="submit" :color="isEditing ? 'orange' : 'success'">
            {{ isEditing ? 'Spremi promjene' : 'Dodaj koktel' }}
          </v-btn>

          <v-btn v-if="isEditing" variant="text" @click="resetForm" class="ml-2">
            Odustani
          </v-btn>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import Swal from 'sweetalert2';
import CocktailCard from '@/components/CocktailCard.vue';
import { ref, onMounted, computed, watch } from 'vue';
import axios from 'axios';

const cocktails = ref([]);
const newCocktail = ref({
  name: '',
  ingredients: '',
  preparation: ''
});

const searchQuery = ref(''); 
const page = ref(1);        
const itemsPerPage = 6;

const isEditing = ref(false); // Prati uređujemo li (true) ili dodajemo (false)
const currentCocktailId = ref(null); // Pamti ID koktela koji se uređuje

const fetchCocktails = async () => {
  try {
    const response = await axios.get('http://localhost:3001/cocktails');
    cocktails.value = response.data;
  } catch (error) {
    console.error('Error fetching cocktails:', error);
  }
};

const submitForm = async () => {
  try {
    if (isEditing.value) {
      console.log("Update za ID ", currentCocktailId.value);
      await axios.put(`http://localhost:3001/cocktails/${currentCocktailId.value}`, newCocktail.value);
      Swal.fire({
  title: 'Uspješno!',
  text: isEditing.value ? 'Koktel je ažuriran.' : 'Novi koktel je dodan u bazu.',
  icon: 'success',
  confirmButtonColor: '#4CAF50'
});
    } else {
      // DODAVANJE
      const response = await axios.post('http://localhost:3001/cocktails', newCocktail.value);
      cocktails.value.push(response.data);
Swal.fire({
  title: 'Uspješno!',
  text: isEditing.value ? 'Koktel je ažuriran.' : 'Novi koktel je dodan u bazu.',
  icon: 'success',
  confirmButtonColor: '#4CAF50'
});
    }
    resetForm();
    await fetchCocktails(); // Ponovno povuci sve podatke da se lista osvježi
  } catch (error) {
  console.error('Greška pri slanju:', error);
  Swal.fire({
    title: 'Greška!',
    text: 'Došlo je do problema pri spremanju koktela.',
    icon: 'error',
    confirmButtonColor: '#F44336'
  });
}
};

// Funkcija koja priprema formu za uređivanje
const startEdit = (cocktail) => {
  isEditing.value = true;
  currentCocktailId.value = cocktail.id;
  newCocktail.value = { 
    name: cocktail.name, 
    ingredients: cocktail.ingredients, 
    preparation: cocktail.preparation 
  };
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
};

// Vraća formu na prazno
const resetForm = () => {
  isEditing.value = false;
  currentCocktailId.value = null;
  newCocktail.value = { name: '', ingredients: '', preparation: '' };
};
const deleteCocktail = async (id) => {
  const result = await Swal.fire({
    title: 'Jeste li sigurni?',
    text: "Ovaj koktel će biti trajno obrisan!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Da, obriši!',
    cancelButtonText: 'Odustani'
  });

  if (result.isConfirmed) {
    try {
      await axios.delete(`http://localhost:3001/cocktails/${id}`);
      cocktails.value = cocktails.value.filter(cocktail => cocktail.id !== id);
      Swal.fire('Obrisano!', 'Koktel je uklonjen iz baze.', 'success');
    } catch (error) {
      console.error('Error deleting cocktail:', error);
      Swal.fire('Greška!', 'Nismo uspjeli obrisati koktel.', 'error');
    }
  }
};

// Filtriranje koktela prema unosu u tražilicu
const filteredCocktails = computed(() => {
  if (!searchQuery.value) return cocktails.value;
  const q = searchQuery.value.toLowerCase();
  return cocktails.value.filter(c => 
    c.name.toLowerCase().includes(q) || 
    c.ingredients.toLowerCase().includes(q)
  );
});

// Nakon filtriranja koktela računa koliko stranica ima
const pageCount = computed(() => {
  return Math.ceil(filteredCocktails.value.length / itemsPerPage);
});

// Smanjuje listu za prikaz samo onih koktela koji idu na trenutnu stranicu
const paginatedCocktails = computed(() => {
  const start = (page.value - 1) * itemsPerPage;
  return filteredCocktails.value.slice(start, start + itemsPerPage);
});

// Ako korisnik počne tipkati vraća ga na prvu stranicu
watch(searchQuery, () => {
  page.value = 1;
});

onMounted(() => {
  fetchCocktails();
});
</script>

<style scoped>
.text-center {
  text-align: center;
}

.my-4 {
  margin-top: 16px;
  margin-bottom: 16px;
}

.mb-3 {
  margin-bottom: 16px;
}

.mb-4 {
  margin-bottom: 32px;
}

.v-card-title {
  text-decoration: solid;
  text-decoration: underline;
}
</style>