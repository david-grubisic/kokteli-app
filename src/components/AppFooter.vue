<template>
  <v-footer class="d-flex flex-column">
    <div class="bg-yellow d-flex w-100 align-center px-4">
      <strong>Kokteli app</strong>

      <v-spacer></v-spacer>

      <v-btn
        v-for="icon in icons"
        :key="icon.icon"
        :href="icon.href"
        :title="icon.title"
        class="mx-4"
        size="small"
        variant="plain"
        target="_blank"
      >
        <v-icon>{{ icon.icon }}</v-icon>
      </v-btn>
    </div>

    <div class="px-4 py-4 bg-black text-center w-100">
  <div class="text-body-1 mb-1">
    <strong>David Grubišić</strong> — Projekt: <span class="text-yellow">Kokteli</span>
  </div>

  <div class="text-caption text-grey-lighten-1 mb-2">
    FPMOZ • Informatički Projekt 2 & Algoritmi u primjeni
  </div>

  <v-divider class="mx-auto mb-2" max-width="200" color="grey"></v-divider>
  
  <div class="text-caption font-weight-thin">
     {{ new Date().getFullYear() }}
  </div>
</div>
  </v-footer>
</template>

<script>
export default {
  data: () => ({
    icons: [
      { icon: 'mdi-facebook', href: 'https://www.facebook.com/fpmoz.ba/?locale=hr_HR', title: 'Facebook' },
      { icon: 'mdi-linkedin', href: 'https://www.linkedin.com/in/david-grubisic/', title: 'LinkedIn' },
      { icon: 'mdi-github', href: 'https://github.com/david-grubisic', title: 'GitHub' },
    ],
  }),
}
</script>

<style scoped>

.bg-black {
  background-color: black;
  color: white;
}
</style>
