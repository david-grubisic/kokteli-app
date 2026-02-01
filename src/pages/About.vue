<template>
  <v-container class="py-10">
    <v-row justify="center">
      <v-col cols="12" md="8" lg="7">
        
        <v-card class="pa-8 rounded-xl elevation-6 text-center mb-8" color="indigo-darken-4" theme="dark">
          <v-icon size="80" color="amber-accent-2" class="mb-4">mdi-glass-cocktail</v-icon>
          <h1 class="text-h3 font-weight-black mb-2">Aplikacija za upravljanje koktelima</h1>
        </v-card>

        <v-card class="pa-6 rounded-xl elevation-2 mb-6">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon start color="indigo">mdi-information-outline</v-icon>
            O projektu
          </v-card-title>
          <v-divider class="mb-4"></v-divider>
          <v-card-text class="text-body-1">
            <p>
              Projekt razvijen kao praktični dio kolegija 
              Informatički projekt 2 i Algoritmi u primjeni. Glavna svrha aplikacije je 
              pružiti intuitivno sučelje za organizaciju i pohranu recepata koktela.
            </p>
            <p class="mt-4">
              Aplikacija demonstrira punu <strong>CRUD funkcionalnost</strong> povezanu na vanjski API sustav, 
              omogućujući korisnicima dodavanje novih recepata, pregled baze u stvarnom vremenu, 
              brzo uređivanje postojećih podataka te sigurno brisanje stavki.
            </p>
          </v-card-text>
        </v-card>

        <v-card class="pa-6 rounded-xl elevation-2 mb-6">
          <v-card-title class="text-h5 d-flex align-center">
            <v-icon start color="indigo">mdi-layers-triple-outline</v-icon>
            Tehnologije
          </v-card-title>
          <v-divider class="mb-4"></v-divider>
          
          <v-list lines="two">
            <v-list-item>
              <template v-slot:prepend><v-icon color="green">mdi-vuejs</v-icon></template>
              <v-list-item-title><strong>Vue.js 3</strong></v-list-item-title>
              <v-list-item-subtitle>Glavni JavaScript framework za izgradnju reaktivnog korisničkog sučelja.</v-list-item-subtitle>
            </v-list-item>

            <v-list-item>
              <template v-slot:prepend><v-icon color="blue">mdi-vuetify</v-icon></template>
              <v-list-item-title><strong>Vuetify 3</strong></v-list-item-title>
              <v-list-item-subtitle>UI biblioteka za responzivni izgled i gotove komponente.</v-list-item-subtitle>
            </v-list-item>

            <v-list-item>
              <template v-slot:prepend><v-icon color="orange">mdi-api</v-icon></template>
              <v-list-item-title><strong>Node.js ALP API</strong></v-list-item-title>
              <v-list-item-subtitle>Backend servis koji služi kao izvor podataka i obrađuje HTTP zahtjeve.</v-list-item-subtitle>
            </v-list-item>

            <v-list-item>
              <template v-slot:prepend><v-icon color="purple">mdi-swap-horizontal</v-icon></template>
              <v-list-item-title><strong>Axios</strong></v-list-item-title>
              <v-list-item-subtitle>Klijent za dohvaćanje podataka s poslužitelja i komunikaciju s API-jem.</v-list-item-subtitle>
            </v-list-item>

            <v-list-item>
              <template v-slot:prepend><v-icon color="red">mdi-bell-ring-outline</v-icon></template>
              <v-list-item-title><strong>SweetAlert2</strong></v-list-item-title>
              <v-list-item-subtitle>3rd party biblioteka za modernije obavijesti i potvrde brisanja. </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>