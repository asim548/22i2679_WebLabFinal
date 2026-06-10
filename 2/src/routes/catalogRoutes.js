const express = require('express');
const {
  addBook,
  updateBook,
  deleteBook,
} = require('../controllers/catalogController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('librarian', 'admin'), addBook);
router.patch('/:id', protect, authorize('librarian', 'admin'), updateBook);
router.delete('/:id', protect, authorize('admin'), deleteBook);

module.exports = router;
