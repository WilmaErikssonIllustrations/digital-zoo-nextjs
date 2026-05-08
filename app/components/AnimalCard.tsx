import { Animal } from "../models/Animal";
import Link from "next/link";

type AnimalCardProps = {
  animal: Animal;
};

export const AnimalCard = ({ animal }: AnimalCardProps) => {
  return (
    <>
      <div>
        <div>
          <img src="{animal.imageUrl}" alt="{animal.name}" />
        </div>
        <h2>{animal.name}</h2>
        <p>{animal.shortDescription}</p>
        <span>{animal.isFed ? "Mätt" : "Hungrig"}</span>
        <Link href={`/DinaDjur/${animal.id}`}></Link>
      </div>
    </>
  );
};
