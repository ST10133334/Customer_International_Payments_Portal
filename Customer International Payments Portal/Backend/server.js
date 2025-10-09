import './loadenv.js'
import express from 'express';
import fs from 'fs';
import https from 'https';
import mongoose from 'mongoose';
import routes from './routes/index.js'

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/CustomerPaymentsDB';
const USE_HTTPS = process.env.USE_HTTPS === "true"

//Add middleware
app.use(express.json());
app.use('/api', routes)

//connects to database and starts server
mongoose.connect(MONGODB_URI, {
}).then(() => {
    console.log('Connected to MongoDB')
    if (USE_HTTPS) {
        const sslOptions = {
            key: fs.readFileSync('./certs/localhost-key.pem'),
            cert: fs.readFileSync('./certs/localhost.pem')
        };
        https.createServer(sslOptions, app).listen(PORT, () => {
            console.log(`HTTPS Server is running on port ${PORT}`)
        });

    } else {
        app.listen(PORT, () => {
            console.log(`HTTPS Server is running on port ${PORT}`)
        });
    }
}).catch((err) => {
    console.log('Could not make MONGODB connection', err);
});