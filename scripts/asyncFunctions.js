const axios = require('axios');

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

// Task 10: Get all books – Using async callback function
async function getAllBooks() {
  try {
    console.log('Fetching all books...');
    const response = await axios.get(`${API_BASE_URL}/books`);
    
    console.log('Books retrieved successfully:');
    console.log(`Total books: ${response.data.count}`);
    console.log('\nBook List:');
    response.data.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.title} by ${book.author} (ISBN: ${book.isbn})`);
    });
    
    return response.data.books;
  } catch (error) {
    console.error('Error fetching books:', error.response?.data?.error || error.message);
    throw error;
  }
}

// Task 11: Search by ISBN – Using Promises
function searchByISBN(isbn) {
  return new Promise((resolve, reject) => {
    axios.get(`${API_BASE_URL}/books/isbn/${isbn}`)
      .then(response => {
        console.log(`\nBook found with ISBN ${isbn}:`);
        console.log(`Title: ${response.data.book.title}`);
        console.log(`Author: ${response.data.book.author}`);
        console.log(`Price: $${response.data.book.price}`);
        console.log(`Stock: ${response.data.book.stock}`);
        resolve(response.data.book);
      })
      .catch(error => {
        console.error(`Error searching book by ISBN ${isbn}:`, error.response?.data?.error || error.message);
        reject(error);
      });
  });
}

// Task 12: Search by Author
async function searchByAuthor(author) {
  try {
    console.log(`\nSearching for books by author: ${author}...`);
    const response = await axios.get(`${API_BASE_URL}/books/author/${encodeURIComponent(author)}`);
    
    console.log(`Found ${response.data.count} book(s) by ${author}:`);
    response.data.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.title} (ISBN: ${book.isbn}) - $${book.price}`);
    });
    
    return response.data.books;
  } catch (error) {
    console.error(`Error searching books by author ${author}:`, error.response?.data?.error || error.message);
    throw error;
  }
}

// Task 13: Search by Title
async function searchByTitle(title) {
  try {
    console.log(`\nSearching for books with title: ${title}...`);
    const response = await axios.get(`${API_BASE_URL}/books/title/${encodeURIComponent(title)}`);
    
    console.log(`Found ${response.data.count} book(s) with title containing "${title}":`);
    response.data.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.title} by ${book.author} (ISBN: ${book.isbn}) - $${book.price}`);
    });
    
    return response.data.books;
  } catch (error) {
    console.error(`Error searching books by title ${title}:`, error.response?.data?.error || error.message);
    throw error;
  }
}

// Example usage function
async function runExamples() {
  try {
    // Task 10: Get all books (async/await)
    await getAllBooks();
    
    // Task 11: Search by ISBN (Promises)
    await searchByISBN('978-0134685991');
    
    // Task 12: Search by Author (async/await)
    await searchByAuthor('Joshua Bloch');
    
    // Task 13: Search by Title (async/await)
    await searchByTitle('Design Patterns');
    
  } catch (error) {
    console.error('Error in examples:', error.message);
  }
}

// Export functions for use in other files
module.exports = {
  getAllBooks,
  searchByISBN,
  searchByAuthor,
  searchByTitle
};

// Run examples if this file is executed directly
if (require.main === module) {
  console.log('Running async function examples...\n');
  runExamples();
}

