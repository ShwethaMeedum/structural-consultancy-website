# Packages Migration Guide

## Overview
Your package system has been updated to support the new service structure with 12 packages organized into 4 categories:

- **Structural Design** (S1, S2, S3)
- **Architectural Design** (A1, A2, A3)
- **Quantity Surveying** (Q1, Q2)
- **Value Packages** (CP1, CP2, CP3)

## Step 1: Update Your Environment

Make sure your `.env` file in the backend folder has the correct MongoDB URI:
```
MONGO_URI=mongodb://your-connection-string
```

## Step 2: Run the Migration Script

The migration script (`backend/scripts/seedPackages.js`) will:
1. Connect to your MongoDB database
2. Delete all existing packages
3. Create 12 new packages with the correct structure

**To run the migration:**

```bash
cd backend
node scripts/seedPackages.js
```

You should see output like:
```
✅ Connected to MongoDB
🗑️ Cleared existing packages
✅ Created 12 packages
  • S1 — Basic Structural Assessment
  • S2 — Full Structural Design Package
  • ... (and others)
```

## Step 3: Verify in Admin Panel

1. Log in to your admin dashboard
2. Go to "Manage Packages"
3. You should see all 12 packages grouped by category
4. Featured packages (CP1 and CP3) will have a "Most Popular" badge

## Changes Made

### Backend
- ✅ Updated `Package.js` model to include `category` field
- ✅ Updated `packageController.js` to handle category in requests

### Frontend
- ✅ Updated `ManagePackages.jsx` admin page to include category selector
- ✅ Updated `Home.jsx` to display packages grouped by category
- ✅ Featured packages now have a special "Most Popular" badge

### Features
- Packages are automatically sorted by category
- Featured packages are highlighted with an amber badge
- Each package shows lead time, description, and bullet points
- "Request Quote" CTA for all packages

## Adding More Packages Later

To add new packages manually through the admin panel:

1. Go to Admin Dashboard → Manage Packages
2. Fill in the form:
   - **Title**: e.g., "S4 — Custom Service"
   - **Category**: Select from dropdown
   - **Lead Time**: e.g., "5-7 working days"
   - **Description**: Short description
   - **Bullets**: Features/benefits (separate with ||)
   - **Featured**: Check if this should be highlighted

3. Click "Add Package"

## Optional: Add-On Services

You can extend the system to include the add-on services listed in your brief:
- Soil test coordination
- Electrical layouts
- Plumbing layouts
- Site inspections
- Structural redesigns
- As-built drawings
- Contractor budgeting consultation
- Permit submission support

Create these as additional packages with category "Add-On Services" if needed.

## Database Schema

Each package now has:
```javascript
{
  _id: ObjectId,
  title: String,           // Package name (e.g., "S1 — Basic Structural Assessment")
  category: String,        // One of: Structural Design, Architectural Design, Quantity Surveying, Value Packages
  description: String,     // Short description of the package
  leadTime: String,        // e.g., "3-5 working days"
  bullets: [String],       // Array of features/benefits
  featured: Boolean,       // True if should show "Most Popular" badge
  createdAt: Date,
  updatedAt: Date
}
```

## Support

If you encounter any issues:
1. Check that MongoDB is running and accessible
2. Verify `MONGO_URI` in your `.env` file
3. Make sure you're running the script from the backend directory
4. Check server logs for connection errors
