const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// Configure Multer storage (store in "uploads" folder)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

// File filter: only PDFs
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed!"), false);
  }
};

// Multer setup (limit size to 2 MB)
const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: fileFilter,
});

// ✅ Serve upload form at "/"
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Resume Upload</title>
      <style>
        body {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #ff6a00, #ee0979);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
        }
        .upload-box {
          background: white;
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 6px 30px rgba(0,0,0,0.3);
          text-align: center;
          max-width: 400px;
          width: 90%;
          animation: fadeIn 1s ease-in-out;
        }
        h2 {
          margin-bottom: 20px;
          color: #444;
        }
        input[type="file"] {
          margin: 20px 0;
        }
        button {
          background: #ff6a00;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          transition: 0.3s;
        }
        button:hover {
          background: #ee0979;
        }
        @keyframes fadeIn {
          from {opacity: 0; transform: translateY(-20px);}
          to {opacity: 1; transform: translateY(0);}
        }
      </style>
    </head>
    <body>
      <div class="upload-box">
        <h2>📄 Upload Resume</h2>
        <p style="color: #666;">(PDF only, max 2MB)</p>
        <form action="/upload" method="post" enctype="multipart/form-data">
          <input type="file" name="resume" accept="application/pdf" required />
          <br>
          <button type="submit">Upload</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// ✅ Upload route with styled response
app.post("/upload", upload.single("resume"), (req, res) => {
  res.send(`
    <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:linear-gradient(135deg,#43cea2,#185a9d);">
      <div style="background:white;padding:30px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.3);text-align:center;">
        <h2 style="color:green;">✅ Resume uploaded successfully!</h2>
        <a href="/" style="display:inline-block;margin-top:20px;text-decoration:none;padding:10px 20px;background:#185a9d;color:white;border-radius:6px;">Upload Another</a>
      </div>
    </div>
  `);
});

// Error handling middleware with styled response
app.use((err, req, res, next) => {
  let message = err.message || "Something went wrong!";
  if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
    message = "❌ File too large! Max 2MB allowed.";
  }
  res.status(400).send(`
    <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:linear-gradient(135deg,#ff512f,#dd2476);">
      <div style="background:white;padding:30px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.3);text-align:center;">
        <h2 style="color:red;">${message}</h2>
        <a href="/" style="display:inline-block;margin-top:20px;text-decoration:none;padding:10px 20px;background:#dd2476;color:white;border-radius:6px;">Try Again</a>
      </div>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
