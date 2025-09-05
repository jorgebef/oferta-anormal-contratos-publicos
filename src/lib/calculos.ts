import type { Analizada, Oferta } from "@/components/CalculadoraOferta/types";

export const toEUR = (opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    // minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...opts,
  });

export const calcularMedia = (ofertas: Oferta[]) => {
  if (ofertas.length <= 1) return ofertas[0].importe;
  const ofertaArr = ofertas.map((o) => o.importe || 0);
  const suma = ofertaArr.reduce((prev, curr) => prev + curr);
  const media = suma / ofertas.length;
  return media;
};

export const esOfertaAnormal = (
  pbl: number,
  ofertas: Oferta[]
): Analizada[] => {
  const MEDIA = calcularMedia(ofertas);

  if (ofertas.length === 1) {
    console.log("1 oferta");
    const res: Analizada[] = ofertas.map((o) => ({
      ...o,
      desviacion: (o.importe - pbl) / pbl,
      anormal: o.importe < pbl * 0.75,
      motivo:
        "Art. 185.3 | Inferior a la media en más de 25 unidades porcentuales",
    }));
    return res;
  }

  if (ofertas.length === 2) {
    const importes = ofertas.map((o) => o.importe || 0);
    const mayorOferta = Math.max(...importes);
    const res: Analizada[] = ofertas.map((o) => ({
      ...o,
      desviacion: (o.importe - mayorOferta) / mayorOferta,
      anormal: o.importe < mayorOferta * 0.8,
      motivo:
        "Art. 185.2: Cuando concurran dos licitadores, la que sea inferior en más de 20 unidades porcentuales a la otra oferta.",
    }));
    return res;
  }

  if (ofertas.length === 3) {
    const importes = ofertas.map((o) => o.importe || 0);
    const mayorImporte = Math.max(...importes);
    // const mayorOferta = ofertas.reduce((prev, curr) => {
    // 	const maxOffer = Math.max(prev.importe, curr.importe);
    // 	return [prev, curr].filter((o) => o.importe === maxOffer)[0];
    // });
    const mayorOferta = ofertas.filter((o) => o.importe === mayorImporte)[0];
    let res: Analizada[];

    if (mayorOferta.importe > MEDIA * 1.1) {
      const ofertasValidas = ofertas.filter((o) => {
        if (o.importe !== mayorOferta.importe && o.id !== mayorOferta.id)
          return o;
      });
      const nuevaMedia = calcularMedia(ofertasValidas);
      res = ofertas.map((o) => ({
        ...o,
        desviacion: (o.importe - nuevaMedia) / nuevaMedia,
        anormal: o.importe < nuevaMedia * 0.9 || o.importe < pbl * 0.75,
        motivo:
          "Art. 185.3 | Cuando concurran tres licitadores, las que sean inferiores en más de 10 unidades porcentuales a la media aritmética de las ofertas presentadas. ...",
      }));
    } else {
      res = ofertas.map((o) => ({
        ...o,
        desviacion: (o.importe - MEDIA) / MEDIA,
        anormal: o.importe < MEDIA * 0.9 || o.importe < pbl * 0.75,
        motivo:
          "Art. 185.3 | Cuando concurran tres licitadores, las que sean inferiores en más de 10 unidades porcentuales a la media aritmética de las ofertas presentadas. ...",
      }));
    }

    return res;
  }

  // 3 o más licitadores
  if (ofertas.length >= 4) {
    const res: Analizada[] = ofertas.map((o) => ({
      ...o,
      desviacion: (o.importe - MEDIA) / MEDIA,
      anormal: o.importe < MEDIA * 0.8,
      motivo:
        "Art. 185.2 | Inferior a la media en más de 25 unidades porcentuales",
    }));
    return res;
  }

  return [
    {
      id: "defaultOffer",
      nombre: "defaultOffer",
      importe: 9999,
      desviacion: 0,
      anormal: false,
      motivo: "Oferta normal",
    },
  ];
};
