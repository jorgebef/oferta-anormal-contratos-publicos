export type Oferta = {
  id: string;
  nombre: string;
  importe: number;
};

export type Analizada = Oferta & {
  desviacion: number;
  anormal: boolean;
  motivo: string;
};
