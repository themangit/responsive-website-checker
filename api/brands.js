
// api/brands.js

import laptops from "../data/laptops.json" with { type: "json" };
import smartphones from "../data/smartphones.json" with { type: "json" };
import tablets from "../data/tablets.json" with { type: "json" };


const deviceCatalogs = {
  laptop: {
    label: "Laptop",
    data: laptops
  },
  smartphone: {
    label: "Smartphone",
    data: smartphones
  },
  tablet: {
    label: "Tablet",
    data: tablets
  }
};

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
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

  const category = (req.query.category || "laptop").toLowerCase();
  const catalog = deviceCatalogs[category];

  if (!catalog) {
    return res.status(400).json({
      success: false,
      message: "Invalid category",
      supportedCategories: Object.keys(deviceCatalogs)
    });
  }

  const brands = [
    ...new Set(catalog.data.devices.map(device => device.brand))
  ].sort();

  return res.status(200).json({
    success: true,
    category: catalog.label,
    total: brands.length,
    brands
  });
}