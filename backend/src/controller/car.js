import createCarService , {getAllCarsService} from '../services/car.js';
export default async function createCar(req, res) {
    const body = req.body;
    if (!body) throw new Error('cannot create a car');
    ;
   const response = await createCarService(body);
   return res.status(201).json(response);
}
export async function getAll(req , res){
return getAllCarsService();
} 