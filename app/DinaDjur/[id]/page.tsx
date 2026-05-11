"use client";
import { useParams } from "next/navigation";
import { useAnimalDetails } from "@/app/hooks/useAnimalDetails";

export default function AnimalDetailsPage() {
  const { id } = useParams();
  const { animal, loading, feedAnimal } = useAnimalDetails(id);
  if (loading)
    return (
      <>
        <div>Hämtar ditt djur...</div>
      </>
    );
  if (!animal)
    return (
      <>
        <div>Något gick fel, inget djur hittades!</div>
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
          <p>Senast matad: {new Date(animal.lastFed).toLocaleTimeString()}</p>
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
