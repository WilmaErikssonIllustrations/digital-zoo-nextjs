import { Animal } from "./Animal";

export type AnimalExt = Animal & {
    longDescription:string;
    lastFed:string;
}