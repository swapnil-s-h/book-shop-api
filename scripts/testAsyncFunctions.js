const { getAllBooks, searchByISBN, searchByAuthor, searchByTitle } = require('./asyncFunctions');

// Test script demonstrating all async functions
async function runTests() {
  console.log('='.repeat(60));
  console.log('Testing Async Functions with Axios');
  console.log('='.repeat(60));
  
  try {
    // Test Task 10: Get all books
    console.log('\n[TEST 1] Task 10: Get all books (async/await)');
    console.log('-'.repeat(60));
    await getAllBooks();
    
    // Test Task 11: Search by ISBN
    console.log('\n[TEST 2] Task 11: Search by ISBN (Promises)');
    console.log('-'.repeat(60));
    await searchByISBN('978-0596009205');
    
    // Test Task 12: Search by Author
    console.log('\n[TEST 3] Task 12: Search by Author (async/await)');
    console.log('-'.repeat(60));
    await searchByAuthor('Eric Freeman');
    
    // Test Task 13: Search by Title
    console.log('\n[TEST 4] Task 13: Search by Title (async/await)');
    console.log('-'.repeat(60));
    await searchByTitle('Clean');
    
    console.log('\n' + '='.repeat(60));
    console.log('All tests completed!');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('\nTest failed:', error.message);
    process.exit(1);
  }
}

// Run tests
runTests();

