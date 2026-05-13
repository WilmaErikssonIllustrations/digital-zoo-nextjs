import { useState, useEffect } from "react";
import { AnimalExt } from "../models/AnimalExt";
import { getAnimalById, updateAnimal, checkIfHungry } from "../services/animalService";

export const useAnimalDetails = (id: string | string[] | undefined) => {
  const [animal, setAnimal] = useState<AnimalExt | null>(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchAnimal = async () => {
        if(!id) return;
      const data = await getAnimalById(Number(id));
      if (data) {
        
        if (data.isFed && checkIfHungry(data.lastFed)) {
          const hungry = {
            ...data,
            isFed: false,
          };
          setAnimal(hungry);
          updateAnimal(hungry);
        } else {
          setAnimal(data);
        }
      }
      setLoading(false);
    };
    fetchAnimal();
  }, [id]);

  const feedAnimal = () => {
    if (!animal) return;
    const udpdatedAnimal: AnimalExt = {
      ...animal,
      isFed: true,
      lastFed: new Date().toISOString(),
    };
    setAnimal(udpdatedAnimal);
    updateAnimal(udpdatedAnimal);
  };

  return {animal,loading,feedAnimal};
};