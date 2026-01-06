import express from 'express';
import { isSafeToHike } from './utils.js';

export const app = express();
app.use(express.json())


app.post('/check-wether', (req, res) => {
    const { temperature, windSpeed } = req.body;

    const safe = isSafeToHike(temperature, windSpeed);
    const response = {
        safe: safe
    }

    if (safe) {
        response.message = "All conditions are good for hiking!"
    } else {
        response.message = "Too windy to hike!" 
    }

    res.status(200).json(response)
})