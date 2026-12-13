import express from "express";
const app = express();
app.use(express.json());
import mongoose from 'mongoose';
import car from './src/routes/car.js'
import cors from 'cors'
const port = 3000;
const MONGO_URI = "mongodb://localhost:27017/mern_practice";
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');

    app.listen(port, () => {
      console.log(`our API running on port ${port}`);
    });
  })
  .catch(error => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });
app.use('/api/car',car);
export default app;