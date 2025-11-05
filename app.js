const express = require("express");
const app = express();
app.use(express.json());

// Fake login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  //  BUG: So sánh sai logic (chỉ check username, bỏ qua password)
  if (username === "admin") {
    return res.status(200).json({ message: "Login success (BUG)" });
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
