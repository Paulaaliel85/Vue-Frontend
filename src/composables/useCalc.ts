import { computed, type Ref } from 'vue'
import { calculateStatics } from '../utils/calculations'
import type { Trip, CalcResult } from '../models/types'

export const useCalc = (trip: Ref<Trip>) => {
  const stats = computed<CalcResult | null>(() => {
    return calculateStatics(trip.value)
  })

  return {
    stats
  }
}