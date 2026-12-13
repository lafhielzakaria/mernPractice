import createCarService from '../services/car.js';
export default async function createCar(req, res) {
    const body = req.query;
    if (!body) throw new Error('cannot create a car');
    ;
   const response = await createCarService(body);
}
export async function getAll(req , res){
return getAllCarsService();
} 