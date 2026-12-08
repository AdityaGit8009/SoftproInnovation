const mongoose = require('mongoose');

const mongoDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(process.env.MONGO_URI, {
        retryWrites: true,
        w: 'majority'
    });
    console.log("Database connected successfully");
};

module.exports = mongoDB;
