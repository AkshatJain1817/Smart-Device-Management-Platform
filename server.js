import express from 'express';
import dotenv from 'dotenv';
import dbconnect from './connfig/db.js';
import { appLimiter } from "./middleware/rateLimit.middleware.js"

dotenv.config();

const app = express();
app.use(express.json());
app.use(appLimiter);

// Connect to the database
dbconnect();

import "./services/device.services.js"

//routes
import authRoutes from './routes/auth.routes.js';
import deviceRoutes from './routes/device.routes.js';
import logRoutes from './routes/log.routes.js'

app.use('/api/auth', authRoutes);
app.use('/api/device', deviceRoutes);
app.use('/devices', logRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
})


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

export default app;

if(process.env.NODE_ENV === "test"){
    app.listen(5001, () => {
        console.log(`Test server is running on port 5001`);
    });
}