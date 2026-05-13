import { Animal } from "../models/Animal";
import { AnimalExt } from "../models/AnimalExt";
import {get} from "./serviceBase";

const BASE_URL = "https://animals.azurewebsites.net/api/animals"
const LOCAL_STORAGE_KEY = "zoo_animals";

export const getAnimals= async (): Promise<Animal[]> => {
    const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (localData) {
    return JSON.parse(localData);
}
    const data = await get<Animal[]>(BASE_URL);

    if (!data) {
    return []; 
  }
  
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  return data;

};

export const getAnimalById = async (id:number): Promise<AnimalExt | undefined> => {
const animals =await getAnimals();
return animals.find((a) =>a.id ===id) as AnimalExt|undefined;
};

export const updateAnimal =(updatedAnimal: AnimalExt) => {
const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
if(localData){
  const animals: AnimalExt[] = JSON.parse(localData);
  const index = animals.findIndex((a)=>a.id=== updatedAnimal.id);
  if (index!== -1){
    animals[index]=updatedAnimal;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(animals));
  }
}
};

export const checkIfHungry = (lastFed: string): boolean => {
  const now = new Date().getTime();
  const lastFedTime = new Date(lastFed).getTime();
  const fourHoursInMs = 4 * 60 * 60 * 1000; 
  
  return (now - lastFedTime) > fourHoursInMs;
};
