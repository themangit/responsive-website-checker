
import laptops from "../data/laptops.json" with { type: "json" };

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "public, max-age=3600");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const brands = [
    ...new Set(laptops.devices.map(device => device.brand))
  ].sort();

  return res.status(200).json({
    success: true,
    total: brands.length,
    brands
  });
}