"use client";

import { useEffect, useState } from "react";
import { Animal } from "../models/Animal";
import { getAnimals } from "../services/animalService";
import { AnimalCard } from "../components/AnimalCard";

export default function DinaDjurPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const data = await getAnimals();
        setAnimals(data);
      } catch (error) {
        console.error("djur hämtades ej");
      } finally {
        setLoading(false);
      }
    };
    fetchAnimals();
  }, []);

  if (loading)
    return (
      <>
        <div>Laddar...</div>
      </>
    );
  else
    return (
      <>
        <div>
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </>
    );
}
