const express = require("express");
const app = express();
app.use(express.json());

// Fixed: thêm password validation
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    return res.status(200).json({ message: "Login success" });
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
