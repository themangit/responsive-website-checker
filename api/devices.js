// api/devices.js

import laptops from "../data/laptops.json" with { type: "json" };
import smartphone from "../data/smartphones.json" with { type: "json" };
import tablets from "../data/tablets.json" with { type: "json" };

const deviceCatalogs = {
  laptop: {
    label: "Laptop",
    data: laptops
  },
  smartphone: {
    label: "Smartphone",
    data: smartphone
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
  const brand = req.query.brand;

  const catalog = deviceCatalogs[category];

  if (!catalog) {
    return res.status(400).json({
      success: false,
      message: "Invalid category",
      supportedCategories: Object.keys(deviceCatalogs)
    });
  }

  let devices = catalog.data.devices;

  if (brand) {
    devices = devices.filter(
      device =>
        device.brand.toLowerCase() === brand.toLowerCase()
    );
  }

  return res.status(200).json({
    success: true,
    category: catalog.label,
    total: devices.length,
    devices
  });
}