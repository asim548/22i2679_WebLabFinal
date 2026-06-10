const express = require('express');
const { getAllMembers, updateMemberStatus } = require('../controllers/memberController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, authorize('librarian', 'admin'), getAllMembers);
router.patch('/:id/status', protect, authorize('admin'), updateMemberStatus);

module.exports = router;
