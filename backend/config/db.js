const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.error(`\n[FATAL] Could not connect to MongoDB.`);
        console.error(`Expected URI: ${process.env.MONGO_URI}`);
        console.error(`Please ensure the MongoDB service is running (Port 27017).`);
        console.error(`If on Windows, ensure 'mongod' is started in a separate terminal.\n`);
        process.exit(1);
    }
};

module.exports = connectDB;
