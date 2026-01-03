// c:\Users\User\Desktop\structural-consultancy-website\backend\api\inquiryAPI.js
import express from "express";
import { sendInquiryEmail } from "../utils/email.js";
import Inquiry from "../models/Inquiry.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false,
      message: "Please provide all required fields: name, email, and message"
    });
  }

  try {
    console.log('Creating new inquiry in database...');
    const inquiry = await Inquiry.create({ name, email, message });
    console.log('Inquiry saved to database:', inquiry);

    console.log('Attempting to send emails...');
    await sendInquiryEmail({ name, email, message });
    console.log('Emails sent successfully');

    return res.status(201).json({
      success: true,
      message: "Your inquiry has been submitted successfully! We'll get back to you soon.",
      data: inquiry
    });

  } catch (error) {
    console.error('Error processing inquiry:', {
      error: error.message,
      stack: error.stack,
      response: error.response?.data
    });

    // Check if it's a validation error
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors
      });
    }

    // If it's an email sending error, still save the inquiry but log the error
    if (error.message.includes('Failed to send email')) {
      console.error('Email sending failed, but inquiry was saved');
      return res.status(201).json({
        success: true,
        message: "Your inquiry has been received, but there was an issue sending the confirmation email. We'll still get back to you soon.",
        data: inquiry
      });
    }

    // For other errors
    return res.status(500).json({
      success: false,
      message: "An error occurred while processing your inquiry. Please try again later."
    });
  }
});

export default router;