const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Handle form submission
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.send(`
      <h2 style="color:red;">❌ Please fill all fields!</h2>
      <a href="/">Go Back</a>
    `);
  }

  // Setup NodeMailer transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `📩 New message from ${name}`,
    text: `
      You received a new message from your portfolio site:
      --------------------------------
      Name: ${name}
      Email: ${email}
      Message: ${message}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send(`
      <h2 style="color:green;">✅ Message sent successfully!</h2>
      <a href="/">Go Back</a>
    `);
  } catch (error) {
    console.error(error);
    res.send(`
      <h2 style="color:red;">❌ Failed to send message. Please try again later.</h2>
      <a href="/">Go Back</a>
    `);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
