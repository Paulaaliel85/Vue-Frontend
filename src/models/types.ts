// pasamos models y tipes.ts a esta carpeta para tenerlos organizados y poder importarlos desde cualquier parte de la aplicacion.
export interface Load {
    km: number;
    liters: number;
}

export interface Trip {
    initKm: number | null;
    loads: Load[];
}

export interface CalcResult {
    totalDistance: number;
    totalLiters: number;
    averageConsumption: number;
}