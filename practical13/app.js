const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

// GET route - Show form
app.get("/", (req, res) => {
  res.render("index", { error: null });
});

// POST route - Handle form submission
app.post("/calculate", (req, res) => {
  let { income1, income2 } = req.body;

  // Validation
  if (!income1 || !income2 || isNaN(income1) || isNaN(income2)) {
    return res.render("index", { error: "Please enter valid numbers for both incomes." });
  }

  income1 = parseFloat(income1);
  income2 = parseFloat(income2);

  const total = income1 + income2;

  res.render("result", { income1, income2, total });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
