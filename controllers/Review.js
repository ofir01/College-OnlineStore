// controllers/Review.js
const { Review } = require('../models');

exports.sendReviewForm = async (req, res) => {
  try {
    const { productId, ratingvalue, reviewvalue } = req.query;

    // שמירה במסד
    const newReview = await Review.create({
      productId: parseInt(productId),
      rating: parseInt(ratingvalue),
      comment: reviewvalue
    });

    console.log("Received review:", req.query);
    res.redirect(`/product/${productId}`);
    //res.json({ success: true, review: newReview });
  } catch (err) {
    console.error("Error inserting into DB:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};
