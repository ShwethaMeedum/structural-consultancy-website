// c:\Users\User\Desktop\structural-consultancy-website\backend\utils\email.js
import nodemailer from 'nodemailer';

// Create a transporter object using Gmail SMTP
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendInquiryEmail = async ({ name, email, message }) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('Email configuration is missing. Please check your .env file');
      throw new Error('Email service is not properly configured');
    }

    // Email to admin
    await transporter.sendMail({
      from: `"Vertex Engineering" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
      subject: `New Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; line-height: 1.6;">
          <h2 style="color: #2563EB;">New Inquiry Received</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> <a href="mailto:${email}">${email}</a></p>
          <p><b>Message:</b></p>
          <div style="background: #f5f5f5; padding: 15px; border-left: 4px solid #2563EB; margin: 10px 0;">
            ${message.replace(/\n/g, '<br>')}
          </div>
          <p style="color:gray;font-size:12px;margin-top:20px;">
            This message was sent from the contact form on Vertex Engineering website.
          </p>
        </div>
      `,
    });

    // Confirmation email to client
    await transporter.sendMail({
      from: `"Vertex Engineering" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: "We've received your inquiry!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #2563EB; margin: 0;">Vertex Engineering</h1>
            <p style="color: #666; margin: 5px 0 0 0;">Structural and Architectural Solutions</p>
          </div>
          
          <div style="background: #fff; border-radius: 8px; padding: 25px; border: 1px solid #e2e8f0;">
            <h2 style="color: #2563EB; margin-top: 0;">Thank you for contacting us, ${name}!</h2>
            
            <p>We've received your message and one of our team members will get back to you within 24-48 hours.</p>
            
            <div style="background: #f8fafc; border-left: 4px solid #2563EB; padding: 12px 15px; margin: 20px 0;">
              <p style="margin: 0; font-style: italic;">${message.replace(/\n/g, '<br>')}</p>
            </div>
            
            <p>For your reference, here's a copy of the information you provided:</p>
            <ul style="padding-left: 20px;">
              <li><strong>Name:</strong> ${name}</li>
              <li><strong>Email:</strong> ${email}</li>
              <li><strong>Time:</strong> ${new Date().toLocaleString()}</li>
            </ul>
            
            <p>If you need immediate assistance, please call us at <strong>+94 71 000 0000</strong>.</p>
            
            <p>Best regards,<br>The Vertex Engineering Team</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; color: #666; font-size: 12px; border-top: 1px solid #e2e8f0; padding-top: 15px;">
            <p>© ${new Date().getFullYear()} Vertex Engineering. All rights reserved.</p>
            <p>
              <a href="https://vertexengineering.com" style="color: #2563EB; text-decoration: none;">Visit our website</a> | 
              <a href="mailto:info@vertexengineering.com" style="color: #2563EB; text-decoration: none;">Email us</a>
            </p>
          </div>
        </div>
      `,
    });

    console.log('Emails sent successfully');
    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email. Please try again later.');
  }
};