import mongoose from "mongoose";
import dotenv from "dotenv";
import College from "./models/College.js"; // Make sure this model exists

dotenv.config();

const colleges = [
  {
    name: "ABC Engineering College",
    location: "Hyderabad",
    course: "Computer Science",
    fee: 120000
  },
  {
    name: "XYZ Institute of Technology",
    location: "Bangalore",
    course: "Electronics",
    fee: 100000
  },
  {
    name: "Sunrise Business School",
    location: "Chennai",
    course: "MBA",
    fee: 150000
  },
  {
    name: "Greenfield Medical College",
    location: "Hyderabad",
    course: "MBBS",
    fee: 250000
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    await College.deleteMany({});
    console.log("Cleared existing colleges.");

    await College.insertMany(colleges);
    console.log("Sample colleges added successfully!");

    mongoose.disconnect();
  } catch (error) {
    console.log("Seeding error:", error);
  }
}

seedDB();
