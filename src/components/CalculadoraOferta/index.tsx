import { CircleQuestionMarkIcon, MinusIcon, PlusIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import type { Analizada, Oferta } from "@/components/CalculadoraOferta/types";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { esOfertaAnormal, toEUR } from "@/lib/calculos";
import { cn } from "@/lib/utils";

const GraficaOfertas = React.lazy(async () => ({
  default: (await import("@/components/CalculadoraOferta/Grafica"))
    .GraficaOfertas,
}));

const DEFAULT_OFERTA: Oferta = {
  id: crypto.randomUUID(),
  nombre: "",
  importe: 0,
};

export const CalculadoraOferta = () => {
  const [pbl, setPbl] = useState<number>(0);
  // const [ofertas, setOfertas] = useState<Licitador[]>([{} as Licitador]);
  const [ofertas, setOfertas] = useState<Oferta[]>([{ ...DEFAULT_OFERTA }]);
  const [analizadas, setAnalizadas] = useState<Analizada[]>([]);

  useEffect(() => {
    setAnalizadas(esOfertaAnormal(pbl, ofertas));
  }, [ofertas, pbl]);

  return (
    <section className="container mx-auto grid min-h-fit grid-cols-1 flex-col gap-10 px-4 md:grid-cols-2 md:px-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 self-start">
          <h3 className="self-start font-medium text-xl">Datos del contrato</h3>

          <div className="flex gap-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor={`pbl-contrato`}>
                Presupuesto Base de Licitación
              </Label>
              <Input
                id={`pbl-contrato`}
                placeholder="PBL"
                type="text"
                onChange={(e) => setPbl(Number(e.target.value))}
                value={pbl === 0 ? "" : pbl}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 self-start">
          <h3 className="self-start font-medium text-xl">
            Ofertas de {ofertas.length || 1}{" "}
            {ofertas.length > 1 ? "licitadores" : "licitador"}
          </h3>

          {ofertas.map((oferta, i) => (
            <div key={`licitador-${i}`} className="flex gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor={`licitador-${i}-nombre`}>
                    Nombre Licitador {i + 1}
                  </Label>
                  <Input
                    id={`licitador-${i}-nombre`}
                    placeholder="Nombre de licitador"
                    type="text"
                    onChange={(e) =>
                      setOfertas((o) => {
                        o[i].nombre = e.target.value;
                        return [...o];
                      })
                    }
                    value={ofertas[i].nombre}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor={`licitador-${i}-oferta`}>
                    Oferta licitador {i + 1}
                  </Label>
                  <Input
                    id={`licitador-${i}-oferta`}
                    placeholder="Oferta de licitador"
                    type="number"
                    onChange={(e) =>
                      setOfertas((o) => {
                        o[i].importe = Number(e.target.value);
                        return [...o];
                      })
                    }
                    value={oferta.importe === 0 ? "" : oferta.importe}
                  />
                </div>
              </div>
              <Button
                size="icon"
                variant="destructive"
                disabled={ofertas.length <= 1}
                className="self-end"
                onClick={() =>
                  setOfertas((o) => {
                    const newOffers = [...o];
                    if (o.length > 1) newOffers.splice(i, 1);
                    return newOffers;
                  })
                }
              >
                <MinusIcon className="size-[1lh]" />
              </Button>
            </div>
          ))}
          <Button
            size="icon"
            onClick={() =>
              setOfertas((ofertas) => [...ofertas, { ...DEFAULT_OFERTA }])
            }
          >
            <PlusIcon />
          </Button>
        </div>
      </div>

      <Table className="w-full">
        <TableCaption>Resultados</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Licitador</TableHead>
            <TableHead>Importe ofertado</TableHead>
            <TableHead>Desviación %</TableHead>
            <TableHead>Anormal</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {analizadas.map(
            ({ id, nombre, importe, desviacion, anormal, motivo }, i) =>
              importe > 0 && (
                <TableRow
                  key={`oferta-${id}`}
                  className={cn(
                    "",
                    importe && {
                      "bg-orange-200 hover:bg-orange-200/70 dark:bg-orange-900 dark:hover:bg-orange-900/70":
                        anormal,
                      "bg-green-200 hover:bg-green-200/70 dark:bg-green-900 dark:hover:bg-green-900/70":
                        !anormal,
                    }
                  )}
                >
                  <TableCell>{nombre || `Licitador ${i + 1}`}</TableCell>
                  <TableCell>{toEUR().format(importe)}</TableCell>
                  <TableCell>{`${Number(desviacion * 100).toFixed(2)}%`}</TableCell>
                  <TableCell className="inline-flex items-center gap-[0.5em] font-mono">
                    {importe && anormal ? "Sí" : "No"}
                    <Drawer>
                      <DrawerTrigger>
                        <CircleQuestionMarkIcon className="inline size-[1lh]" />
                      </DrawerTrigger>
                      <DrawerContent>
                        <div className="mx-auto px-4 pb-12">
                          <DrawerHeader>
                            <DrawerTitle>Motivo de anormalidad</DrawerTitle>
                            <DrawerDescription>
                              Aquí explicamos si la oferta es anormal o no
                            </DrawerDescription>
                          </DrawerHeader>
                          <p className="mx-auto w-fit max-w-lg leading-tight">
                            {anormal ? motivo : "Oferta normal"}
                          </p>
                        </div>
                      </DrawerContent>
                    </Drawer>
                  </TableCell>
                </TableRow>
              )
          )}
        </TableBody>
      </Table>

      <div className="mt-10 size-full max-w-3xl md:col-span-2">
        <GraficaOfertas ofertas={ofertas} />
      </div>
    </section>
  );
};
