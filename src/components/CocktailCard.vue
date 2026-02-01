<template>
  <v-card class="mb-4">
    <v-card-title>{{ cocktail.name }}</v-card-title>
    <v-card-subtitle>Sastojci:</v-card-subtitle>
    <v-card-text>{{ cocktail.ingredients }}</v-card-text>
    <v-card-subtitle>Priprema:</v-card-subtitle>
    <v-card-text>{{ cocktail.preparation }}</v-card-text>
    
    <v-card-actions>
      <v-btn color="primary" variant="text" @click="$emit('edit', cocktail)">
        Uredi koktel
      </v-btn>

      <v-btn color="error" variant="text" @click="$emit('delete', cocktail.id)">
        Obriši koktel
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
// Primamo objekt 'cocktail' od roditelja
defineProps({
  cocktail: Object
});

// Definiramo događaje (emits) koje šaljemo roditelju
defineEmits(['edit', 'delete']);
</script>