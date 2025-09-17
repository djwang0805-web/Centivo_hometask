const express = require('express');
const app = express();
const mongoose = require('mongoose');
const mongoUri = 'mongodb://localhost:27017/db';
const userRoute = require('./routers/user');
const PORT = 3000;

app.use(express.urlencoded());
app.use(express.json({session: false}));

mongoose.connect(mongoUri)
.then(() => {
  console.log("Connected to MongoDB");
})
.catch((err) => {
  console.log("Error connecting to MongoDB: ", err.message);
});

app.use('/users', userRoute);

app.listen(PORT, () => {
  console.log("Server is listening at PORT 3000");
});

