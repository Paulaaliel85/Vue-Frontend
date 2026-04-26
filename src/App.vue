<script setup lang="ts">
import { ref } from "vue";
import type { Load, Trip } from "./models/types";

const trip = ref<Trip>({
  initKm: 0,
  loads: []
});

// variables reactivas para inputs
const initKmInput = ref<number | null>(null);
const kmInput = ref<number | null>(null);
const litersInput = ref<number | null>(null);

function test(): void {
  console.log(trip.value);
}

function Load(): Load {
  if (trip.value.initKm === 0 && initKmInput.value !== null) {
    trip.value.initKm = initKmInput.value;
  }

  const load: Load = {
    km: kmInput.value || 0,
    liters: litersInput.value || 0
  };

  trip.value.loads.push(load);
  return load;
}
</script>

<template>
  <div class="bg-green-500 w-40 h-80 text-white">
    Tailwind Funcionando
  </div>
</template>

<style scoped>
</style>
// PASAMOS TODA LA ESTRCTURA HTML DEL TRABAJO ANTERIOS //

// 


// la manera de escribir es en 3 partes SCRIP - TEMPLATE - STYLE donde podemos escribir estilos apuntanos a nuestro componentes, // 
// en react retornabamos nuestro codigo en html, en vue tenemos el template donde escribimos nuestro codigo html, y el script donde escribimos la logica de nuestro componente, y el style donde escribimos los estilos de nuestro componente.
// CTRF F arriba va la palabra y abajo el cambio 

// estados de la aplicacion 