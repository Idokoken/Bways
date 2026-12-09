const Newsletter = require("../models/newsLetterModel");

// Subscribe to newsletter
exports.subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email || typeof email !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Email address is required." });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Check if email already exists
    const existingSubscriber = await Newsletter.findOne({
      email: normalizedEmail,
    });

    if (existingSubscriber) {
      if (existingSubscriber.isSubscribed) {
        return res.status(200).json({
          success: true,
          message: "You are already subscribed to our newsletter.",
        });
      }

      // Allow previously unsubscribed users to subscribe
      existingSubscriber.isSubscribed = true;
      await existingSubscriber.save();

      return res.status(200).json({
        success: true,
        message: "You have successfully subscribed to our newsletter!",
      });
    }

    // Create new subscriber
    await Newsletter.create({
      email: normalizedEmail,
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    });
  } catch (error) {
    // Handle duplicate email race condition
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        message: "You are already subscribed to our newsletter.",
      });
    }

    console.error("Newsletter subscription error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

// Get all newsletter subscribers (admin use)
exports.getNewsletterSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find({
      isSubscribed: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: subscribers.length,
      subscribers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve newsletter subscribers.",
    });
  }
};
