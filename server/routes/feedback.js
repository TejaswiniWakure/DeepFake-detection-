import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import nodemailer from 'nodemailer';

const router = express.Router();

// IN-MEMORY DATABASE FOR ZERO-CONFIG TESTING
const feedbackDB = [];

// Setup Nodemailer Transporter
// NOTE: For this to work in production, you need to set EMAIL_USER and EMAIL_PASS in server/.env
// e.g. EMAIL_USER=your_email@gmail.com, EMAIL_PASS=your_google_app_password
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'tejaswiniwakure542@gmail.com',
      pass: process.env.EMAIL_PASS || 'placeholder_password'
    }
  });
};

router.post('/submit', async (req, res) => {
  try {
    const { name, email, category, message } = req.body;
    
    const feedback = {
      _id: uuidv4(),
      name,
      email,
      category,
      message,
      replies: [],
      status: 'New',
      createdAt: new Date()
    };
    
    feedbackDB.unshift(feedback);
    
    // Attempt to send email to Admin
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: '"TruthLens Support" <noreply@truthlens.ai>',
        to: 'tejaswiniwakure542@gmail.com', // Always send to Admin
        replyTo: email, // This allows the admin to hit 'Reply' in Gmail and send it directly to the user!
        subject: `New Feedback Received: ${category}`,
        html: `
          <h3>New feedback from ${name} (${email})</h3>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      });
      console.log("Admin notification email simulated/sent.");
    } catch (emailErr) {
      console.log("Email could not be sent. Please configure EMAIL_USER and EMAIL_PASS in .env.");
    }
    
    res.status(201).json({ success: true, feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

router.get('/all', async (req, res) => {
  try {
    res.json(feedbackDB);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

router.post('/reply', async (req, res) => {
  try {
    const { feedbackId, replyMessage } = req.body;
    
    const feedback = feedbackDB.find(f => f._id === feedbackId);
    if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

    feedback.replies.push({
      message: replyMessage,
      date: new Date(),
      from: 'Admin (tejaswiniwakure542@gmail.com)'
    });
    feedback.status = 'Replied';

    // Attempt to send reply email to the User who submitted the feedback
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: '"TruthLens Support" <tejaswiniwakure542@gmail.com>',
        to: feedback.email,
        subject: `Re: Your TruthLens Feedback (${feedback.category})`,
        html: `
          <h3>Hello ${feedback.name},</h3>
          <p>Thank you for reaching out to TruthLens Support. Here is our reply to your message:</p>
          <blockquote style="border-left: 4px solid #4f46e5; padding-left: 10px; margin-left: 0;">
            ${replyMessage}
          </blockquote>
          <hr/>
          <p><strong>Your Original Message:</strong></p>
          <p>${feedback.message}</p>
        `
      });
      console.log(`Reply email simulated/sent to user: ${feedback.email}`);
    } catch (emailErr) {
      console.log("Reply email could not be sent. Please configure EMAIL_USER and EMAIL_PASS in .env.");
    }

    res.json({ success: true, feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
