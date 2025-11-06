const express = require("express");
const app = express();
app.use(express.json());

// Fake login API (BUG: chỉ check username)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin") {
    return res.status(200).json({ message: "Login success (BUG)" });
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));