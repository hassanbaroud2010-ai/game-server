const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let players = [];

app.get("/", (req, res) => {
  res.send("Game Server is Running 🚀");
});

app.post("/save-score", (req, res) => {
  const { name, score } = req.body;

  if (!name || !score) {
    return res.status(400).json({ message: "Missing data" });
  }

  players.push({ name, score });

  players.sort((a, b) => b.score - a.score);

  res.json({ message: "Score saved!" });
});

app.get("/leaderboard", (req, res) => {
  res.json(players.slice(0, 10));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
