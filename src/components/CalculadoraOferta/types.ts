export type Oferta = {
	id: string;
	nombre: string;
	importe: number;
};

export type Analizada = Oferta & {
	anormal: boolean;
	motivo: string;
};
