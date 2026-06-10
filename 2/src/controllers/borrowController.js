const Book = require('../models/Book');
const Borrow = require('../models/Borrow');
const AppError = require('../utils/AppError');

const BORROW_DAYS = 14;
const MAX_RENEWALS = 2;

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const syncOverdueStatus = async (borrow) => {
  if (borrow.status === 'borrowed' && new Date() > borrow.dueDate) {
    borrow.status = 'overdue';
    await borrow.save();
  }
  return borrow;
};

exports.borrowBook = async (req, res, next) => {
  try {
    const { bookId } = req.body;

    if (!bookId) {
      return next(new AppError('bookId is required', 400));
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    if (book.availableCopies < 1) {
      return next(new AppError('No copies available for borrowing', 400));
    }

    const activeBorrow = await Borrow.findOne({
      member: req.user._id,
      book: bookId,
      status: { $in: ['borrowed', 'overdue'] },
    });

    if (activeBorrow) {
      return next(new AppError('You already have an active borrow for this book', 400));
    }

    const borrow = await Borrow.create({
      member: req.user._id,
      book: bookId,
      dueDate: addDays(new Date(), BORROW_DAYS),
    });

    book.availableCopies -= 1;
    await book.save();

    const populated = await Borrow.findById(borrow._id)
      .populate('book', 'title author isbn')
      .populate('member', 'name email');

    res.status(201).json({
      success: true,
      message: 'Book borrowed successfully',
      borrow: populated,
    });
  } catch (error) {
    next(error);
  }
};

exports.getBorrowHistory = async (req, res, next) => {
  try {
    const filter =
      req.user.role === 'member'
        ? { member: req.user._id }
        : req.user.role === 'librarian'
          ? {}
          : { member: req.user._id };

    const borrows = await Borrow.find(filter)
      .populate('book', 'title author isbn category')
      .populate('member', 'name email role')
      .sort({ createdAt: -1 });

    for (const borrow of borrows) {
      await syncOverdueStatus(borrow);
    }

    res.json({
      success: true,
      count: borrows.length,
      borrows,
    });
  } catch (error) {
    next(error);
  }
};

exports.returnBook = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id).populate('book');

    if (!borrow) {
      return next(new AppError('Borrow record not found', 404));
    }

    if (borrow.status === 'returned') {
      return next(new AppError('Book already returned', 400));
    }

    if (req.user.role === 'member' && borrow.member.toString() !== req.user._id.toString()) {
      return next(new AppError('You can only return your own borrowed books', 403));
    }

    borrow.status = 'returned';
    borrow.returnDate = new Date();
    await borrow.save();

    const book = await Book.findById(borrow.book._id);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.json({
      success: true,
      message: 'Book returned successfully',
      borrow,
    });
  } catch (error) {
    next(error);
  }
};

exports.renewBorrow = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      return next(new AppError('Borrow record not found', 404));
    }

    if (borrow.member.toString() !== req.user._id.toString()) {
      return next(new AppError('You can only renew your own borrows', 403));
    }

    if (borrow.status === 'returned') {
      return next(new AppError('Cannot renew a returned book', 400));
    }

    if (borrow.renewCount >= MAX_RENEWALS) {
      return next(new AppError('Maximum renewal limit reached', 400));
    }

    borrow.dueDate = addDays(borrow.dueDate, BORROW_DAYS);
    borrow.renewCount += 1;
    borrow.status = 'borrowed';
    await borrow.save();

    const populated = await Borrow.findById(borrow._id)
      .populate('book', 'title author isbn')
      .populate('member', 'name email');

    res.json({
      success: true,
      message: 'Borrowing period renewed successfully',
      borrow: populated,
    });
  } catch (error) {
    next(error);
  }
};

exports.getOverdueBorrowings = async (req, res, next) => {
  try {
    const borrows = await Borrow.find({ status: { $in: ['borrowed', 'overdue'] } })
      .populate('book', 'title author isbn')
      .populate('member', 'name email role')
      .sort({ dueDate: 1 });

    const overdue = [];
    for (const borrow of borrows) {
      const updated = await syncOverdueStatus(borrow);
      if (updated.status === 'overdue') overdue.push(updated);
    }

    res.json({
      success: true,
      count: overdue.length,
      borrows: overdue,
    });
  } catch (error) {
    next(error);
  }
};
