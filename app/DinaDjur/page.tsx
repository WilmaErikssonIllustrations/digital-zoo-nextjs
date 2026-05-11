"use client";

import { AnimalCard } from "../components/AnimalCard";
import { useAnimals } from "../hooks/useAnimals";

export default function DinaDjurPage() {
  const { animals, loading } = useAnimals();

  if (loading)
    return (
      <>
        <div>Förbereder Djurparken🐾...</div>
      </>
    );
  else
    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </>
    );
}
