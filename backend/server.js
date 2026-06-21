const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/songs", require("./routes/songs"));
app.use("/api/movies", require("./routes/movies"));
app.use("/api/people", require("./routes/people"));

// Health check
app.get("/", (req, res) => {
  res.json({ message: "KLH Lyrics API is running!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
