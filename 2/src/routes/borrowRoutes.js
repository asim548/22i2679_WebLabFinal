const express = require('express');
const {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBorrow,
  getOverdueBorrowings,
} = require('../controllers/borrowController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/overdue', protect, authorize('librarian'), getOverdueBorrowings);
router.post('/', protect, authorize('member'), borrowBook);
router.get('/', protect, getBorrowHistory);
router.patch('/:id/return', protect, authorize('member', 'librarian'), returnBook);
router.patch('/:id/renew', protect, authorize('member'), renewBorrow);

module.exports = router;
