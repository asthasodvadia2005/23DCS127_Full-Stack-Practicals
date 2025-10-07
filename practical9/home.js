const express = require("express");
const router = express.Router();

// Home route with styled HTML
router.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Product Site</title>
        <style>
          body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f4f4f4;
          }
          h1 {
            font-size: 64px;
            font-weight: bold;
            color: #2c3e50;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <h1>Welcome to our site</h1>
      </body>
    </html>
  `);
});

module.exports = router;

