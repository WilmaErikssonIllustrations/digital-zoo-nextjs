"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimalExt } from "@/app/models/AnimalExt";
import { getAnimalById, updateAnimal } from "@/app/services/animalService";

export default function AnimalDetailsPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<AnimalExt | null>(null);
  useEffect(() => {
    const fetchAnimal = async () => {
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

  if (!animal)
    return (
      <>
        <div>Hämtar ditt djur🐾...</div>
      </>
    );
  return (
    <>
      <div>
        <h1>{animal.name}</h1>
        <img src={animal.imageUrl} />
        <p>{animal.longDescription}</p>
        <p>
          {animal.isFed
            ? `Tyvärr kan du inte mata ${animal.name} just nu, men om du kommer tillbaka lite senare är ${animal.name} glad att få lite mat igen! Djuren kan matas var tredje timma.`
            : `${animal.name} är hungrig, mata med knappen nedan!`}
        </p>
        <div>
          <p>Senast matad: {new Date(animal.lastFed).toISOString()}</p>
          <button
            onClick={feedAnimal}
            disabled={animal.isFed}
            className={` p-4 ${animal.isFed ? "bg-gray-500" : "bg-orange-400 cursor-pointer"}`}
          >
            {animal.isFed ? `${animal.name} är Mätt.` : `mata ${animal.name}`}
          </button>
        </div>
      </div>
    </>
  );
}
