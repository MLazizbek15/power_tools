const db = require("../config/db.config");
const { hashPassword, comparePassword } = require("../utils/bcrypt.util");
const { generateToken } = require("../utils/jwt.util");
const { generateOTP, sendOTP } = require("../utils/otp.util");

let otpStorage = {};

const register = async (req, res) => {
  try {
    const { name, phone_number, email, password, role, address } = req.body;

    const hashedPassword = await hashPassword(password);

    db.query(
      `INSERT INTO user (name, phone_number, email, password, role, address, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, phone_number, email, hashedPassword, role, address, true],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User registered successfully!" });
      }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const sendOtp = async (req, res) => {
  const { email } = req.body;
  const otp = generateOTP();
  otpStorage[email] = otp;

  await sendOTP(email, otp);
  res.json({ message: "OTP sent successfully" });
};

const verifyOtp = (req, res) => {
  const { email, otp } = req.body;
  if (otpStorage[email] && otpStorage[email] === otp) {
    delete otpStorage[email];
    return res.json({ message: "OTP verified successfully" });
  }
  return res.status(400).json({ message: "Invalid OTP" });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    db.query("SELECT * FROM user WHERE email = ?", [email], async (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) return res.status(404).json({ message: "User not found" });

      const user = results[0];
      const isMatch = await comparePassword(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

      const token = generateToken(user);
      res.json({ message: "Login successful", token });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login, sendOtp, verifyOtp };
