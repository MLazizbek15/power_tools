
const nodemailer = require("nodemailer");

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (email, otp) => {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "mahmudov.laziz15@gmail.com",
      pass: "1524",
    },
  });

  await transporter.sendMail({
    from: "Power Tools <mahmudov.laziz15@gmail.com>",
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP code is: ${otp}`,
  });
};

module.exports = { generateOTP, sendOTP };
