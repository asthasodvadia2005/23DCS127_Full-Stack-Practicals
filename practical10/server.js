const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Path to your log file
const logfilePath = path.join(__dirname, "error.log");

// Route to display logs
app.get("/logs", (req, res) => {
  fs.readFile(logfilePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading log file:", err.message);
      return res
        .status(500)
        .send(`<h2 style="color:red;">Error: Cannot read log file. <br>${err.message}</h2>`);
    }

    // Render log content inside <pre> for formatting
    res.send(`
      <html>
        <head>
          <title>Log Viewer</title>
          <style>
            body { font-family: monospace; background:#111; color:#eee; padding:20px; }
            pre { white-space: pre-wrap; word-wrap: break-word; }
            h1 { color: #0f0; }
          </style>
        </head>
        <body>
          <h1>Server Logs</h1>
          <pre>${data}</pre>
        </body>
      </html>
    `);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Log Viewer running at http://localhost:${PORT}/logs`);
});
