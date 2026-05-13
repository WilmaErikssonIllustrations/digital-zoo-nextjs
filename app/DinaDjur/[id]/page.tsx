"use client";
import { useParams } from "next/navigation";
import { useAnimalDetails } from "@/app/hooks/useAnimalDetails";
import { useImageLoader } from "@/app/hooks/useImageLoader";
import { checkIfHungry } from "@/app/services/animalService";

export default function AnimalDetailsPage() {
  const { id } = useParams();
  const { animal, loading, feedAnimal } = useAnimalDetails(id);
  const {
    displaySrc,
    imageClasses,
    handleError,
    hasError,
    isLoading,
    handleLoad,
    imgRef,
  } = useImageLoader(animal?.imageUrl || "");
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
  const isHungry = checkIfHungry(animal.lastFed);
  const objectPosition =
    animal.name === "Flaxan" ? "object-[center_20%]" : "object-center";
  return (
    <>
      <main className="flex justify-center items-center min-h-screen w-full p-8 md:p-12">
        <article className="flex flex-col justify-center items-center gap-10 w- full max-w-6xl mx-auto bg-zinc-900/70 p-10 md:p-24 text-amber-50/90 rounded">
          <h1 className="text-4xl font-playfair">{animal.name}</h1>
          <div className="relative overflow-hidden rounded-2xl">
            {isLoading && !hasError && (
              <div className="absolute inset-0 flex items-center justify-center text-amber-50/50 italic animate-pulse">
                Hämtar bild...
              </div>
            )}
            <img
              className={`w-72 h-72 md:w-96 md:h-96 ${imageClasses} ${
                hasError ? "p-20 md:p-25" : ""
              }
                ${objectPosition}
              `}
              ref={imgRef}
              src={displaySrc}
              alt={animal.name}
              onError={handleError}
              onLoad={handleLoad}
            />
          </div>

          <p className="text-left leading-[1.8] font-playfair bg-zinc-950/70 rounded p-8 md:p-16 max-w-3xl">
            {animal.longDescription}
          </p>
          <p>Senast matad: {new Date(animal.lastFed).toLocaleString()}</p>
          <p className="text-amber-50/70 text-sm md:text-base max-w-prose text-center leading-relaxed italic">
            {animal.isFed
              ? `Tyvärr kan du inte mata ${animal.name} just nu, men om du kommer tillbaka lite senare är ${animal.name} glad att få lite mat igen! Djuren kan matas var fjärde timma.`
              : `${animal.name} är hungrig, mata med knappen nedan!`}
          </p>
          <button
            onClick={feedAnimal}
            disabled={animal.isFed}
            className={` p-3 rounded-lg ${animal.isFed ? "bg-gray-500" : "bg-orange-200 hover:bg-orange-300 text-teal-950"}`}
          >
            {animal.isFed ? `${animal.name} är Mätt.` : `mata ${animal.name}`}
          </button>
        </article>
      </main>
    </>
  );
}
