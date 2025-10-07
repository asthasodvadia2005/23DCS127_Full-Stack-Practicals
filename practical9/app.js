const express = require("express");
const app = express();

// Import routes
const homeRouter = require("./routes/home");

// Use routes
app.use("/", homeRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

