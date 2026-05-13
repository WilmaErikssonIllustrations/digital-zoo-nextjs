"use client";
import { Animal } from "../models/Animal";
import Link from "next/link";
import { useImageLoader } from "../hooks/useImageLoader";

type AnimalCardProps = {
  animal: Animal;
};

export const AnimalCard = ({ animal }: AnimalCardProps) => {
  const { displaySrc, imageClasses, handleError } = useImageLoader(
    animal.imageUrl,
  );
  return (
    <>
      <Link href={`/DinaDjur/${animal.id}`}>
        <div className="flex flex-col items-center gap-6 bg-zinc-900/70 p-8 rounded border border-white/5 transition-all duration-500 hover:bg-zinc-900/90 hover:scale-[1.02] shadow-xl h-full max-w-[416px]">
          <div className="relative overflow-hidden rounded-2xl w-full aspect-[4/3] bg-zinc-950/30 ">
            <img
              src={displaySrc}
              alt={animal.name}
              className={`w-full h-full ${imageClasses} ${
                animal.name === "Flaxan"
                  ? "object-[center_20%]"
                  : "object-center"
              }`}
              onError={handleError}
            />
          </div>

          <div className="flex flex-col justify-center items-center leading-[1.8] font-playfair rounded">
            <h2 className="text-2xl font-playfair text-amber-50/90">
              {animal.name}
            </h2>
            <span className="text-amber-50/45">
              {animal.isFed ? "Mätt" : "Hungrig"}
            </span>
          </div>
          <p className="font-playfair leading-[1.5] tracking-[0.5]">
            {animal.shortDescription}
          </p>
        </div>
      </Link>
    </>
  );
};
