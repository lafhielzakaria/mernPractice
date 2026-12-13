import createCarService , {getAllCarsService} from '../services/car.js';
export default async function createCar(req, res) {
  try {
    console.log("Received:", req.body);

    const response = await createCarService(req.body);

    return res.status(201).json(response);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message
    });
  }
}
export async function getAll(req , res){
const cars  = await  getAllCarsService();
return res.status(200).json(cars);
} 