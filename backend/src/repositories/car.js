import Car from '../models/Car.js';
export function createCarRepo(body){
    console.log(body);
 return Car.create(body);
}
export function getAllCarsRepo(body){
 return Car.find();
}