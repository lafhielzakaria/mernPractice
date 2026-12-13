import { createCarRepo , getAllCarsRepo } from "../repositories/car.js"

export default async function createCarService(body){
return createCarRepo(body);
}
export function getAllCarsService(){
return getAllCarsRepo();
}