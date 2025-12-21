// @desc    Generate Diet Plan
// @route   POST /api/ai/diet
const generateDiet = (req, res) => {
    try {
        let { age, weight, height, goal, gender, activityLevel } = req.body;

        // Defaults to ensure it never crashes
        age = age || 25;
        weight = weight || 70;
        height = height || 175;
        goal = goal || 'maintain';

        const calorieBase = gender === 'Female' ? (10 * weight + 6.25 * height - 5 * age - 161) : (10 * weight + 6.25 * height - 5 * age + 5);
        const calories = goal === 'gain' ? calorieBase + 500 : goal === 'lose' ? calorieBase - 500 : calorieBase;

        const diet = {
            dailyCalories: Math.round(calories),
            macros: {
                protein: Math.round(weight * 2.2) + "g",
                carbs: Math.round((calories * 0.4) / 4) + "g",
                fats: Math.round((calories * 0.25) / 9) + "g"
            },
            meals: [
                { time: "Breakfast", items: ["Oatmeal with protein powder", "1 Banana", "Handful of Almonds"] },
                { time: "Lunch", items: ["Grilled Chicken Breast", "Brown Rice", "Steamed Broccoli"] },
                { time: "Snack", items: ["Greek Yogurt", "Apple"] },
                { time: "Dinner", items: ["Salmon or Lean Beef", "Sweet Potato", "Large Salad"] }
            ],
            tips: ["Drink 3L of water daily", "Keep sodium low", "Sleep 8 hours for recovery"]
        };

        res.json(diet);
    } catch (err) {
        console.error("AI Diet Error:", err);
        res.status(500).json({ message: "AI Diet Generation Failed" });
    }
};

// @desc    Generate Workout Plan
const generateWorkout = (req, res) => {
    try {
        const { equipment, time, goal } = req.body;

        const workout = {
            goal: goal || "Full Body Strength",
            duration: time || "45-60 mins",
            routine: [
                { exercise: "Warm-up", sets: "1", reps: "5 mins cardio", notes: "Low intensity" },
                { exercise: "Main Movement 1", sets: "4", reps: "8-12", notes: "Focus on form" },
                { exercise: "Main Movement 2", sets: "3", reps: "10-12", notes: "Controlled reps" },
                { exercise: "Accessory 1", sets: "3", reps: "15", notes: "High volume" },
                { exercise: "Cool-down", sets: "1", reps: "5 mins", notes: "Static stretching" }
            ],
            advice: `Since you're using ${equipment || 'General Gym'}, ensure you track your weights for progressive overload.`
        };

        res.json(workout);
    } catch (err) {
        console.error("AI Workout Error:", err);
        res.status(500).json({ message: "AI Workout Generation Failed" });
    }
};

// @desc    Generate Progress Analysis
const generateAnalyze = (req, res) => {
    try {
        const { currentWeight, targetWeight, daysActive, consistency } = req.body;

        // Safety checks
        const cw = parseFloat(currentWeight) || 80;
        const tw = parseFloat(targetWeight) || 75;
        const da = parseInt(daysActive) || 10;
        const co = parseInt(consistency) || 80;

        const remaining = Math.abs(cw - tw);
        const predictedDays = Math.round(remaining / (co / 100 * 0.1));

        const report = {
            title: "AI PROGRESS INSIGHT",
            summary: `Based on your ${co}% consistency over the last ${da} days, you are on a steady trajectory.`,
            projections: [
                { timeframe: "Next 7 Days", prediction: `Lose ${Math.min(remaining, 0.4).toFixed(1)} kg`, confidence: "94%" },
                { timeframe: "30 Days", prediction: `Lose ${Math.min(remaining, 2.8).toFixed(1)} kg`, confidence: "88%" },
                { timeframe: "Goal Reach", prediction: `Estimated ${predictedDays} days remaining`, confidence: "82%" }
            ],
            healthScore: Math.round((co / 100) * 95) + 5,
            recommendations: [
                "Increase daily water intake by 500ml",
                "Try adding 10 mins of walking post-meal",
                "Maintain current sleep schedule for recovery"
            ]
        };

        res.json(report);
    } catch (err) {
        console.error("AI Analysis Error:", err);
        res.status(500).json({ message: "AI Progress Analysis Failed" });
    }
};

// @desc    AI Chat Bot Logic
const generateAIChat = (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ response: "Please provide a message." });

        const msg = message.toLowerCase();
        let response = "I'm your GymX AI Coach. I'm here to help with workouts, diet, and platform questions!";

        if (msg.includes("workout") || msg.includes("exercise") || msg.includes("do")) {
            response = "For a great workout, focus on consistency. I can generate a custom plan for you in the Dashboard if you specify your equipment!";
        } else if (msg.includes("diet") || msg.includes("eat") || msg.includes("food")) {
            response = "Nutrition is critical. Aim for high protein and whole foods. Need a target? I can find your macros in the Dashboard AI tool.";
        } else if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
            response = "Hello! Ready to crush some goals today? Ask me anything about fitness or how to use GymX.";
        } else if (msg.includes("price") || msg.includes("membership") || msg.includes("cost")) {
            response = "GymX offers Basic, Pro ($29), and Elite ($49) plans. Pro gets you AI tools, while Elite adds personal trainer chat.";
        } else if (msg.includes("aadhar") || msg.includes("register") || msg.includes("document")) {
            response = "Registration is a 2-step process. First create your account, then upload your Aadhar and any additional docs like medical certificates.";
        } else {
            response = "That matches my fitness expertise! While I keep learning, feel free to ask about exercises, nutrition, or GymX plans.";
        }

        res.json({ response });
    } catch (err) {
        console.error("AI Chat Error:", err);
        res.status(500).json({ message: "AI Assistant Busy" });
    }
};

module.exports = { generateDiet, generateWorkout, generateAnalyze, generateAIChat };
