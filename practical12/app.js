const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Serve the form
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Kids Calculator</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 40px;
            background-color: #f0f8ff;
          }
          h1 {
            color: #333;
          }
          form {
            margin: 20px auto;
            display: inline-block;
            padding: 20px;
            border: 2px solid #ccc;
            border-radius: 10px;
            background: #fff;
          }
          input, select, button {
            padding: 10px;
            margin: 5px;
            font-size: 16px;
          }
          .result {
            font-weight: bold;
            color: green;
            margin-top: 20px;
          }
          .error {
            font-weight: bold;
            color: red;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <h1>Kids Calculator 🧮</h1>
        <form action="/calculate" method="post">
          <input type="text" name="num1" placeholder="Enter first number" required />
          <input type="text" name="num2" placeholder="Enter second number" required />
          <br>
          <select name="operation">
            <option value="add">➕ Add</option>
            <option value="subtract">➖ Subtract</option>
            <option value="multiply">✖ Multiply</option>
            <option value="divide">➗ Divide</option>
          </select>
          <br>
          <button type="submit">Calculate</button>
        </form>
      </body>
    </html>
  `);
});

// Handle calculation
app.post("/calculate", (req, res) => {
  const { num1, num2, operation } = req.body;

  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  // Check invalid inputs
  if (isNaN(n1) || isNaN(n2)) {
    return res.send(`
      <p class="error">❌ Please enter valid numbers only.</p>
      <a href="/">Go Back</a>
    `);
  }

  let result;
  switch (operation) {
    case "add":
      result = n1 + n2;
      break;
    case "subtract":
      result = n1 - n2;
      break;
    case "multiply":
      result = n1 * n2;
      break;
    case "divide":
      if (n2 === 0) {
        return res.send(`
          <p class="error">❌ Cannot divide by zero.</p>
          <a href="/">Go Back</a>
        `);
      }
      result = n1 / n2;
      break;
    default:
      return res.send(`
        <p class="error">❌ Invalid operation.</p>
        <a href="/">Go Back</a>
      `);
  }

  res.send(`
    <p class="result">✅ Result: <b>${result}</b></p>
    <a href="/">Go Back</a>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
