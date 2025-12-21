const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');

// Models
const User = require('./models/User');
const Trainer = require('./models/Trainer');
const Workout = require('./models/Workout');
const DietPlan = require('./models/DietPlan');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Trainer.deleteMany();
        await Workout.deleteMany();
        await DietPlan.deleteMany();

        console.log('Data Cleared');

        // Users
        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('password123', salt);

        const createdUsers = await User.insertMany([
            { name: 'Admin User', email: 'admin@gym.com', password, role: 'admin' },
            { name: 'Trainer John', email: 'john@gym.com', password, role: 'trainer' },
            { name: 'Member Alice', email: 'alice@example.com', password, role: 'member' }
        ]);

        const adminUser = createdUsers[0]._id;
        const trainerUser = createdUsers[1]._id;

        // Trainers
        const createdTrainers = await Trainer.insertMany([
            { name: 'John Doe', speciality: 'Strength', bio: 'Expert strength coach.', user: trainerUser },
            { name: 'Jane Smith', speciality: 'Yoga', bio: 'Yoga master.' },
        ]);

        // Workouts
        await Workout.insertMany([
            { title: 'Full Body Blast', description: 'Complete workout', level: 'Beginner', category: 'Strength', trainer: createdTrainers[0]._id },
            { title: 'Morning Yoga', description: 'Relaxing flow', level: 'Beginner', category: 'Yoga', trainer: createdTrainers[1]._id }
        ]);

        // Diet Plans
        await DietPlan.insertMany([
            { name: 'Weight Loss Basic', calories: 1500, protein: 120, fat: 50, carbs: 150, goal: 'weight_loss', type: 'Non-Veg' },
            { name: 'Muscle Gain', calories: 3000, protein: 200, fat: 80, carbs: 400, goal: 'weight_gain', type: 'Veg' }
        ]);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Trainer.deleteMany();
        await Workout.deleteMany();
        await DietPlan.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
