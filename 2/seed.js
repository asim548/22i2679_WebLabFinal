require('dotenv').config();
const connectDB = require('./src/config/db');
const User = require('./src/models/User');
const Book = require('./src/models/Book');

const seedUsers = [
  {
    name: 'System Admin',
    email: 'admin@library.com',
    password: 'Admin@1234',
    role: 'admin',
    status: 'active',
  },
  {
    name: 'Main Librarian',
    email: 'librarian@library.com',
    password: 'Lib@1234',
    role: 'librarian',
    status: 'active',
  },
];

const seedBooks = [
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Programming',
    copies: 5,
    availableCopies: 5,
    publishedYear: 2008,
    description: 'A handbook of agile software craftsmanship.',
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    isbn: '978-0201616224',
    category: 'Programming',
    copies: 4,
    availableCopies: 4,
    publishedYear: 1999,
    description: 'Your journey to mastery.',
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262033848',
    category: 'Computer Science',
    copies: 3,
    availableCopies: 3,
    publishedYear: 2009,
    description: 'Comprehensive algorithms textbook.',
  },
];

const seedDatabase = async () => {
  await connectDB();

  for (const userData of seedUsers) {
    const existing = await User.findOne({ email: userData.email });
    if (existing) {
      existing.name = userData.name;
      existing.role = userData.role;
      existing.status = userData.status;
      existing.password = userData.password;
      await existing.save();
      console.log(`Updated user: ${userData.email}`);
    } else {
      await User.create(userData);
      console.log(`Created user: ${userData.email}`);
    }
  }

  for (const bookData of seedBooks) {
    const existing = await Book.findOne({ isbn: bookData.isbn });
    if (!existing) {
      await Book.create(bookData);
      console.log(`Created book: ${bookData.title}`);
    } else {
      console.log(`Book already exists: ${bookData.title}`);
    }
  }

  console.log('\nSeed completed successfully.');
  console.log('Admin   -> admin@library.com / Admin@1234');
  console.log('Librarian -> librarian@library.com / Lib@1234');
  process.exit(0);
};

seedDatabase().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
