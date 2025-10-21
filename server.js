import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.static("public"));
const PORT = 5000;

// Mock harassment data with lighting info
const harassmentReports = [
  { lat: 28.614, lon: 77.210, severity: 3, lit: "no" },
  { lat: 28.615, lon: 77.212, severity: 4, lit: "yes" },
  { lat: 28.613, lon: 77.208, severity: 5, lit: "no" },
  { lat: 28.616, lon: 77.215, severity: 2, lit: "yes" }
];

// API endpoint
app.get("/api/harassment", (req, res) => {
  res.json(harassmentReports);
});

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
