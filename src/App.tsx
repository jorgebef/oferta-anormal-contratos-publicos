import React from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const CalculadoraOferta = React.lazy(async () => ({
  default: (await import("@/components/CalculadoraOferta")).CalculadoraOferta,
}));

export default function App() {
  return (
    <>
      <header className="mb-10 bg-muted">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-8">
          <div>Calculadora de oferta anormal</div>
          <ThemeToggle />
        </div>
      </header>

      <CalculadoraOferta />
    </>
  );
}
