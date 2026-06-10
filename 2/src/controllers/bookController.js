const Book = require('../models/Book');
const AppError = require('../utils/AppError');

exports.getBooks = async (req, res, next) => {
  try {
    const { q, author, category } = req.query;
    const filter = {};

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { isbn: { $regex: q, $options: 'i' } },
      ];
    }

    if (author) filter.author = { $regex: author, $options: 'i' };
    if (category) filter.category = { $regex: category, $options: 'i' };

    const books = await Book.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};
