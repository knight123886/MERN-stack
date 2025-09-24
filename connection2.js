// Import dependencies
import express from "express";
import mongoose from "mongoose";

// Create an Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Set the port
const PORT = 7000;

// The MongoDB connection URL. Replace with your own if needed.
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

// Define a Mongoose Schema for the users
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

// Create a Mongoose Model from the schema
const UserModel = mongoose.model("users", userSchema);

// --- API Routes ---

// 1. GET route to fetch all users
app.get("/getUsers", async (req, res) => {
  try {
    const userData = await UserModel.find();
    res.json(userData);
  } catch (err) {
    res.status(500).send("Error fetching users");
  }
});

// 2. POST route to create a new user
app.post("/createUser", async (req, res) => {
  try {
    // Create a new user instance from the request body
    const newUser = new UserModel(req.body);

    // Save the new user to the database
    const savedUser = await newUser.save();

    res.status(201).json(savedUser); // Send back the created user with a 201 status
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).send("Error creating user");
  }
});
