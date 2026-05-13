"use client";

import { AnimalCard } from "../components/AnimalCard";
import { useAnimals } from "../hooks/useAnimals";
import { checkIfHungry } from "../services/animalService";
import { AnimalExt } from "../models/AnimalExt";

export default function DinaDjurPage() {
  const { animals, loading } = useAnimals();
  const hungryAnimalsCount = animals.filter((animal) =>
    checkIfHungry((animal as AnimalExt).lastFed),
  ).length;

  if (loading)
    return (
      <>
        <div>Förbereder Djurparken🐾...</div>
      </>
    );
  else
    return (
      <>
        <header className="w-full text-center h-full flex flex-col gap-10 mt-20 mb-20 justify-center items-center text-amber-50/90 ">
          <h1 className="text-lg md:text-3xl tracking-tight">
            Välkommen till vår digitala djurpark!
          </h1>
          <p className="text-lg">
            Här kan du läsa på mer om våra olika djur och du har även möjlighet
            att mata dem.
          </p>
        </header>
        <div className="w-24 h-px bg-amber-50/20 mx-auto"></div>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 p-10 max-w-6xl mx-auto">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </main>
      </>
    );
}
