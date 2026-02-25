require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRouter = require('./routes/task');
const userRouter = require('./routes/user');
const { isAuthenticated } = require('./middlewares/auth');

const app = express()
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`);
    next();
})
app.use(express.json())
app.use('/tasks', isAuthenticated, taskRouter);
app.use('/users', userRouter);

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`✅ Server is Running at PORT : ${PORT}`);
            console.log(`url ⏩ http://localhost:${PORT} or http://127.0.0.1:${PORT}`);
        })
    } catch (error) {
        console.log("⛔ Failed to connect to MongoDB");
        console.log(error);
    }
}

startServer()