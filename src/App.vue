<script setup lang="ts">
import { ref } from "vue";
import type { Load, Trip } from "./models/types";

const trip = ref<Trip>({
  initKm: 0,
  loads: []
});

const initKmInput = ref<number | null>(null);
const kmInput = ref<number | null>(null);
const litersInput = ref<number | null>(null);

function addLoad() {
  if (trip.value.initKm === 0 && initKmInput.value !== null) {
    trip.value.initKm = initKmInput.value;
  }

  trip.value.loads.push({
    km: kmInput.value || 0,
    liters: litersInput.value || 0
  });

  kmInput.value = null;
  litersInput.value = null;
}
</script>

<template>
  <div class="max-w-xl mx-auto p-6 space-y-4">

    <h1 class="text-3xl font-bold text-green-600">
      Bitácora de Viaje Vue
    </h1>

    <input
      v-model="initKmInput"
      type="number"
      placeholder="KM Inicial"
      class="border p-2 w-full"
    />

    <input
      v-model="kmInput"
      type="number"
      placeholder="Kilómetros actuales"
      class="border p-2 w-full"
    />

    <input
      v-model="litersInput"
      type="number"
      placeholder="Litros cargados"
      class="border p-2 w-full"
    />

    <button
      @click="addLoad"
      class="bg-green-500 text-white px-4 py-2 rounded"
    >
      Agregar carga
    </button>

    <table class="w-full border mt-4">
      <thead>
        <tr class="bg-gray-200">
          <th class="border p-2">KM</th>
          <th class="border p-2">Litros</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(load, index) in trip.loads"
          :key="index"
        >
          <td class="border p-2">{{ load.km }}</td>
          <td class="border p-2">{{ load.liters }}</td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<style scoped>
</style>