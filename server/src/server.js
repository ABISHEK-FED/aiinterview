import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("MONGO_URI:", process.env.MONGO_URI);
console.log(
  "GROQ KEY EXISTS:",
  !!process.env.GROQ_API_KEY
);