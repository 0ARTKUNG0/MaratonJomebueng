const express = require('express');
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const cors = require('cors');

const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;
const BASE_URL = process.env.BASE_URL;

const app = express();

app.use(express.json());
app.use(cors({ origin: BASE_URL, methods: ['GET', 'POST', 'PUT', 'DELETE'], credentials: true }));
app.get('/', (req, res) => {
    res.send("<h1>Welcome to the NPRU Blog Restful API</h1>");
});

//connect to mongoDB
if (!DB_URL) {
    console.error("MongoDB URL is missing. Please set it in your .env file.");
    process.exit(1);
} else {
    mongoose.connect(DB_URL)
        .then(() => {
            console.log("Connected to MongoDB successfully");
        })
        .catch((err) => {
            console.error("MongoDB connection error", err.message);
        });
}

const runnerRouter = require('./router/runner.router');
const shippingRouter = require('./router/shipping.router');
const registrationRouter = require('./router/registration.router');
const paymentRouter = require('./router/payment.router');
const priceRateRouter = require("./router/price_rate.router");

app.use('/api/v1/runner', runnerRouter);
app.use('/api/v1/shipping', shippingRouter);
app.use('/api/v1/registration', registrationRouter);
app.use('/api/v1/payment', paymentRouter);
app.use('/api/v1/price-rate', priceRateRouter);
app.use('/api/v1/race-category', require('./router/race_category.router'));
app.use('/api/v1/age-group', require('./router/age_group.router'));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

