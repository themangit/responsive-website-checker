
export default function handler(req, res) {
  return res.status(200).json({
    success: true,
    message: "Responsive Website Checker API is running.",
    service: "TheMan Freelance",
    timestamp: new Date().toISOString()
  });
}
