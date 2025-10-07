const express = require("express");
const session = require("express-session");

const app = express();
const PORT = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Session setup
app.use(
  session({
    secret: "library_secret_key", // change in production
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }, // 1 minute session
  })
);

// ✅ Login Page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Library Portal Login</title>
      <style>
        body {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4);
          font-family: Arial, sans-serif;
        }
        .box {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          text-align: center;
        }
        input {
          padding: 10px;
          width: 80%;
          margin: 10px 0;
        }
        button {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          background: #ff6a00;
          color: white;
          cursor: pointer;
        }
        button:hover {
          background: #ee0979;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h2>📚 Library Portal Login</h2>
        <form method="POST" action="/login">
          <input type="text" name="username" placeholder="Enter your name" required />
          <br>
          <button type="submit">Login</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// ✅ Handle Login
app.post("/login", (req, res) => {
  const { username } = req.body;
  if (username) {
    req.session.user = {
      name: username,
      loginTime: new Date().toLocaleString(),
    };
    res.redirect("/profile");
  } else {
    res.send("❌ Please enter a valid name!");
  }
});

// ✅ Profile Page (protected)
app.get("/profile", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/");
  }
  res.send(`
    <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:linear-gradient(135deg,#43cea2,#185a9d);">
      <div style="background:white;padding:30px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.3);text-align:center;">
        <h2>👤 Welcome, ${req.session.user.name}</h2>
        <p><b>Login Time:</b> ${req.session.user.loginTime}</p>
        <a href="/logout" style="display:inline-block;margin-top:20px;text-decoration:none;padding:10px 20px;background:#185a9d;color:white;border-radius:6px;">Logout</a>
      </div>
    </div>
  `);
});

// ✅ Logout
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.send("Error logging out!");
    res.redirect("/");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Library Portal running at http://localhost:${PORT}`);
});
