
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

app.post("/chat", (req, res) => {
    const userMessage = req.body.message;

    const reply = "You said: " + userMessage;

    res.json({ reply });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server running");
});
