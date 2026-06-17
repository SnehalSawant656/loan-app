
const multer = require("multer");
const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });


const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

console.log("✅ Server starting...");

/* ✅ Test Route */
app.get("/", (req, res) => {
  res.send("🚀 Backend is running...");
});

/* ✅ Login API */
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "DB error", err });
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = result[0];

      if (user.password !== password) {
        return res.status(400).json({ message: "Invalid password" });
      }

      res.json({
        message: "✅ Login successful",
        user: {
          id: user.id,
          name: user.full_name,
          email: user.email
        }
      });
    }
  );
});

/* ✅ Register API */
app.post("/api/register", (req, res) => {
  const { fullName, email, password } = req.body;

  db.query(
    "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
    [fullName, email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Error creating user", err });
      }

      res.json({
        message: "✅ User registered successfully",
        user: { fullName, email }
      });
    }
  );
});

/* ✅ Start Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



/*  Apply Loan API */
app.post("/api/loans", upload.single("document"), (req, res) => {

  //  Generate unique loan ID
  const loanId = `LN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const {
    userId,
    loanType,
    amount,
    tenure,
    tenureType,
    disbursementDate
  } = req.body;

  const document = req.file ? req.file.filename : null;

  db.query(
    `INSERT INTO loans 
     (loan_id, user_id, loan_type, amount, tenure, tenure_type, disbursement_date, document) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [loanId, userId, loanType, amount, tenure, tenureType, disbursementDate, document],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error saving loan" });
      }

      res.json({
        message: "✅ Loan application submitted successfully",
        loanId   
      });
    }
  );
});


/* ✅ Get Loans by User */
app.get("/api/loans/:userId", (req, res) => {
  const { userId } = req.params;

  db.query(
    "SELECT * FROM loans WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
    (err, result) => {
      
if (err) {
  console.error("❌ DB ERROR:", err);   // ✅ ADD THIS
  return res.status(500).json({ message: "Error saving loan", error: err });
}


      res.json(result);
    }
  );
});

