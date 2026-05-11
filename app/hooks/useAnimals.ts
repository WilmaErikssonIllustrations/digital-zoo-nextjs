import { useEffect, useState } from "react";
import { Animal } from "../models/Animal";
import { getAnimals } from "../services/animalService";

export const useAnimals = ()=> {
  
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
  return {animals,loading};
}