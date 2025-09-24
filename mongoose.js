// Import dependencies
import express from "express";
import mongoose from "mongoose";

// Create an Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Set the port
const PORT = 7000;

// Directly provide the MongoDB connection URL here
const MONGO_URL = "mongodb://localhost:27017/5thsemISE";

// Connect to MongoDB and start the server
mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ Database connected successfully.");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error("Database connection failed:", err.message);
});


// Define user schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

// Create a Mongoose model
const UserModel = mongoose.model("users", userSchema);

// --- API Routes ---

// Route to get all users
app.get("/getUsers", async (req, res) => {
  try {
    const userData = await UserModel.find();
    res.json(userData);
  } catch (err) {
    res.status(500).send("Error fetching users");
  }
});

// Route to create a new user
app.post("/createUser", async (req, res) => {
  try {
    const newUser = new UserModel(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).send("Error creating user");
  }
});