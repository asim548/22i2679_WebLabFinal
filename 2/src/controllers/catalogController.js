const Book = require('../models/Book');
const AppError = require('../utils/AppError');

exports.addBook = async (req, res, next) => {
  try {
    const { title, author, isbn, category, copies, publishedYear, description } = req.body;

    if (!title || !author || !isbn || !category || !copies) {
      return next(new AppError('Title, author, ISBN, category, and copies are required', 400));
    }

    if (Number(copies) < 1) {
      return next(new AppError('Copies must be at least 1', 400));
    }

    const book = await Book.create({
      title,
      author,
      isbn,
      category,
      copies: Number(copies),
      availableCopies: Number(copies),
      publishedYear,
      description,
    });

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      book,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    const { title, author, isbn, category, copies, publishedYear, description } = req.body;
    const borrowedCount = book.copies - book.availableCopies;

    if (title) book.title = title;
    if (author) book.author = author;
    if (isbn) book.isbn = isbn;
    if (category) book.category = category;
    if (publishedYear !== undefined) book.publishedYear = publishedYear;
    if (description !== undefined) book.description = description;

    if (copies !== undefined) {
      const newCopies = Number(copies);
      if (newCopies < borrowedCount) {
        return next(new AppError('Copies cannot be less than currently borrowed amount', 400));
      }
      book.copies = newCopies;
      book.availableCopies = newCopies - borrowedCount;
    }

    await book.save();

    res.json({
      success: true,
      message: 'Book updated successfully',
      book,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return next(new AppError('Book not found', 404));
    }

    if (book.availableCopies < book.copies) {
      return next(new AppError('Cannot delete a book that is currently borrowed', 400));
    }

    await book.deleteOne();

    res.json({
      success: true,
      message: 'Book deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
