const express = require('express');
const { getBooks } = require('../controllers/bookController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getBooks);

module.exports = router;
