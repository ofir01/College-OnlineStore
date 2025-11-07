const express = require('express');
const router = express.Router();
const ApiController = require('../controllers/Review');

router.get('/', ApiController.sendReviewForm);



module.exports = router;
