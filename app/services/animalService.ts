import { Animal } from "../models/Animal";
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