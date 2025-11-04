const { db, dbRun } = require('../database/database');

// Sample books data
const sampleBooks = [
  {
    isbn: '978-0134685991',
    title: 'Effective Java',
    author: 'Joshua Bloch',
    description: 'A must-have book for every Java programmer',
    price: 49.99,
    stock: 50
  },
  {
    isbn: '978-0596009205',
    title: 'Head First Design Patterns',
    author: 'Eric Freeman',
    description: 'A brain-friendly guide to design patterns',
    price: 39.99,
    stock: 30
  },
  {
    isbn: '978-1491920492',
    title: 'You Don\'t Know JS',
    author: 'Kyle Simpson',
    description: 'A series of books diving deep into JavaScript',
    price: 29.99,
    stock: 40
  },
  {
    isbn: '978-0596009205',
    title: 'Head First Design Patterns',
    author: 'Elisabeth Robson',
    description: 'A brain-friendly guide to design patterns',
    price: 39.99,
    stock: 30
  },
  {
    isbn: '978-0132350884',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    description: 'A Handbook of Agile Software Craftsmanship',
    price: 44.99,
    stock: 25
  }
];

async function initializeDatabase() {
  try {
    console.log('Initializing database...');
    
    // Clear existing data (optional - comment out if you want to keep data)
    // await dbRun('DELETE FROM reviews');
    // await dbRun('DELETE FROM books');
    
    // Insert sample books
    for (const book of sampleBooks) {
      try {
        await dbRun(
          `INSERT INTO books (isbn, title, author, description, price, stock)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [book.isbn, book.title, book.author, book.description, book.price, book.stock]
        );
        console.log(`Inserted book: ${book.title}`);
      } catch (err) {
        if (err.message.includes('UNIQUE constraint')) {
          console.log(`Book ${book.isbn} already exists, skipping...`);
        } else {
          console.error(`Error inserting book ${book.title}:`, err.message);
        }
      }
    }
    
    console.log('Database initialization completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initializeDatabase();

