import { Animal } from "../models/Animal";
import Link from "next/link";

type AnimalCardProps = {
  animal: Animal;
};

export const AnimalCard = ({ animal }: AnimalCardProps) => {
  return (
    <>
      <div>
        <Link href={`/DinaDjur/${animal.id}`}>
          <div className="">
            <img src={animal.imageUrl} />
          </div>
          <h2>{animal.name}</h2>
          <p>{animal.shortDescription}</p>
          <span>{animal.isFed ? "Mätt" : "Hungrig"}</span>
        </Link>
      </div>
    </>
  );
};
