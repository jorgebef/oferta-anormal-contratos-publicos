import { Bar, BarChart, Label, ReferenceLine, XAxis } from "recharts";
import type { Oferta } from "@/components/CalculadoraOferta/types";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { calcularMedia, toEUR } from "@/lib/calculos";

export const GraficaOfertas = ({ ofertas }: { ofertas: Oferta[] }) => {
  const chartConfig: ChartConfig = {
    importe: {
      label: "Importe oferta:  ",
      color: "#9fa36b",
    },
    media: {
      label: "Media",
      color: "#60a5fa",
    },
  };

  // const chartData = [...ofertas, { media: calcularUmbral(ofertas) }];
  const chartData = ofertas.map((oferta, i) => ({
    nombre: oferta.nombre || `Licitador ${i + 1}`,
    importe: oferta.importe,
    esBaja: oferta.importe ? oferta.importe < calcularMedia(ofertas) : false,
  }));

  const MEDIA = calcularMedia(ofertas);

  return (
    <ChartContainer
      // className="**:overflow-visible"
      config={chartConfig}
    >
      <BarChart accessibilityLayer data={chartData}>
        <ChartTooltip
          content={
            <ChartTooltipContent
              payload={[
                {
                  dataKey: "importe",
                  formatter: (val) => toEUR().format(Number(val)),
                },
              ]}
            />
          }
        />
        <Bar dataKey="importe" fill="var(--chart-4)" radius={2} />
        {/* <YAxis */}
        {/* 	dataKey="importe" */}
        {/* 	className="**:text-[0.7rem]" */}
        {/* 	// fill="var(--color-muted-foreground)" */}
        {/* 	tickFormatter={(val) => toEUR().format(val)} */}
        {/* /> */}
        <XAxis dataKey="nombre" className="**:fill-foreground **:font-medium **:text-sm" />
        {ofertas.length > 1 && (
          <ReferenceLine y={MEDIA} stroke="var(--color-foreground)" strokeWidth={1} isFront={true}>
            <Label className="translate-y-[0.5lh]" fill="var(--color-foreground)" position="center">
              {toEUR().format(MEDIA)}
            </Label>
            <Label
              className="translate-y-[-0.5lh]"
              fill="var(--color-foreground)"
              position="center"
            >
              Media
            </Label>
          </ReferenceLine>
        )}
      </BarChart>
    </ChartContainer>
  );
};
