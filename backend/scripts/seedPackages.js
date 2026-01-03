import mongoose from "mongoose";
import dotenv from "dotenv";
import Package from "../models/Package.js";

dotenv.config();

const packages = [
  // STRUCTURAL DESIGN
  {
    title: "S1 — Basic Structural Assessment",
    category: "Structural Design",
    description: "For contractors or owners who already have an architectural plan. Quick approvals and basic safety checking.",
    leadTime: "3-5 working days",
    bullets: [
      "Beam, column, slab sizing",
      "Basic structural layout",
      "Recommendations for safer design",
      "Issues identification (if any)",
    ],
    featured: false,
  },
  {
    title: "S2 — Full Structural Design Package",
    category: "Structural Design",
    description: "Complete structural design for new houses and small commercial buildings up to 3 storeys.",
    leadTime: "7-10 working days",
    bullets: [
      "Complete structural drawings (PDF + DWG)",
      "Beam layout",
      "Column layout",
      "Slab + reinforcement detailing",
      "Footing/foundation design",
      "Structural calculation report (if required)",
      "Coordination with your architect (if needed)",
      "Revisions included",
    ],
    featured: false,
  },
  {
    title: "S3 — Structural Verification & Modification",
    category: "Structural Design",
    description: "For extensions, renovations, adding floors, or strengthening existing buildings.",
    leadTime: "5-7 working days",
    bullets: [
      "Structural stability assessment",
      "Redesign where required",
      "Recommended strengthening methods",
      "Report for council or owner",
    ],
    featured: false,
  },

  // ARCHITECTURAL DESIGN
  {
    title: "A1 — Concept Plan Development",
    category: "Architectural Design",
    description: "For clients starting from scratch or contractors needing quick layout options.",
    leadTime: "3-5 working days",
    bullets: [
      "2D concept plan",
      "Space planning",
      "Functional layout variations",
    ],
    featured: false,
  },
  {
    title: "A2 — Full Architectural Drawing Package",
    category: "Architectural Design",
    description: "Council-ready architectural drawings for full new house construction and small commercial buildings.",
    leadTime: "10-14 working days",
    bullets: [
      "Floor plans",
      "Elevations",
      "Sections",
      "Roof plan",
      "Door/window schedules",
      "Council-ready package",
      "Revision rounds included",
    ],
    featured: false,
  },
  {
    title: "A3 — 3D Elevation Visualization",
    category: "Architectural Design",
    description: "3D visualizations for owner presentations and approval meetings.",
    leadTime: "5-7 working days",
    bullets: [
      "3D front elevation",
      "Material and colour design",
      "Realistic or semi-realistic render style",
    ],
    featured: false,
  },

  // QUANTITY SURVEYING & COST
  {
    title: "Q1 — Preliminary Cost Estimate",
    category: "Quantity Surveying",
    description: "For early budgeting, contractor quotations, and bank loan estimation.",
    leadTime: "2-3 working days",
    bullets: [
      "High-level cost estimate",
      "Material + labour range",
      "Cost breakdown per section",
    ],
    featured: false,
  },
  {
    title: "Q2 — Detailed BOQ (Bill of Quantities)",
    category: "Quantity Surveying",
    description: "Item-wise quantities and detailed cost breakdown for accurate budgeting and tender submissions.",
    leadTime: "5-7 working days",
    bullets: [
      "Item-wise quantities",
      "Material + labour breakdown",
      "Total cost summary",
      "Editable Excel BOQ",
      "Optional: Engineer-sign validation",
    ],
    featured: false,
  },

  // COMBINED VALUE PACKAGES
  {
    title: "CP1 — Structure + BOQ Package",
    category: "Value Packages",
    description: "Best for small contractors wanting to win more projects. Complete structural design plus detailed BOQ.",
    leadTime: "12-17 working days",
    bullets: [
      "Full Structural Design (S2)",
      "Detailed BOQ (Q2)",
      "Priority support",
      "Coordination for architectural adjustments",
    ],
    featured: true,
  },
  {
    title: "CP2 — Architecture + Structure Package",
    category: "Value Packages",
    description: "Full plan plus safe structure for clients wanting complete design package.",
    leadTime: "17-24 working days",
    bullets: [
      "Full Architectural Package (A2)",
      "Full Structural Package (S2)",
      "One combined revision",
      "Smooth coordination between architect & engineer",
    ],
    featured: false,
  },
  {
    title: "CP3 — Full House & Commercial Design Package",
    category: "Value Packages",
    description: "One-stop solution for complete builds: architectural plans, structural design, and detailed BOQ.",
    leadTime: "21-28 working days",
    bullets: [
      "Architectural Plans",
      "Structural Design",
      "Detailed BOQ",
      "Revisions",
      "Coordination & support",
      "Optional 3D elevations",
      "Optional site visits",
    ],
    featured: true,
  },
];

async function seedPackages() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/structural-consultancy");
    console.log("✅ Connected to MongoDB");

    // Clear existing packages
    await Package.deleteMany({});
    console.log("🗑️ Cleared existing packages");

    // Insert new packages
    const created = await Package.insertMany(packages);
    console.log(`✅ Created ${created.length} packages`);

    created.forEach((pkg) => {
      console.log(`  • ${pkg.title}`);
    });

    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding packages:", err.message);
    process.exit(1);
  }
}

seedPackages();
