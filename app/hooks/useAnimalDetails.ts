import { useState, useEffect } from "react";
import { AnimalExt } from "../models/AnimalExt";
import { getAnimalById, updateAnimal } from "../services/animalService";

export const useAnimalDetails = (id: string | string[] | undefined) => {
  const [animal, setAnimal] = useState<AnimalExt | null>(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchAnimal = async () => {
        if(!id) return;
      const data = await getAnimalById(Number(id));
      if (data) {
        const now = new Date().getTime();
        const lastFedTime = new Date(data.lastFed).getTime();
        const threeHoursInMs = 1000 * 60 * 60 * 3;
        const timePassed = now - lastFedTime;
        if (data.isFed && timePassed >= threeHoursInMs) {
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