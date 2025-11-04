# Book Shop API

A comprehensive Node.js book shop API with user authentication, book management, and review system.

## Features

### General Users
- ✅ Get book list (Task 1)
- ✅ Get books by ISBN (Task 2)
- ✅ Get books by Author (Task 3)
- ✅ Get books by Title (Task 4)
- ✅ Get book reviews (Task 5)
- ✅ Register new user (Task 6)
- ✅ Login as registered user (Task 7)

### Registered Users
- ✅ Add/Modify book review (Task 8)
- ✅ Delete book review (Task 9)

### Node.js Async Functions (Tasks 10-13)
- ✅ Get all books using async/await (Task 10)
- ✅ Search by ISBN using Promises (Task 11)
- ✅ Search by Author (Task 12)
- ✅ Search by Title (Task 13)

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd books
```

2. Install dependencies:
```bash
npm install
```

3. Initialize the database:
```bash
npm run init-db
```

4. Create a `.env` file (optional, defaults are provided):
```env
PORT=3000
JWT_SECRET=your-secret-key-change-in-production
API_BASE_URL=http://localhost:3000/api
```

## Running the Application

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Books

#### Get All Books
- **GET** `/api/books`
- **Description**: Get all books in the shop
- **Response**: List of all books

#### Get Book by ISBN
- **GET** `/api/books/isbn/:isbn`
- **Description**: Get a book by its ISBN
- **Parameters**: `isbn` (path parameter)
- **Response**: Book object

#### Get Books by Author
- **GET** `/api/books/author/:author`
- **Description**: Get all books by a specific author
- **Parameters**: `author` (path parameter)
- **Response**: List of books by the author

#### Get Books by Title
- **GET** `/api/books/title/:title`
- **Description**: Get all books matching a title (partial match)
- **Parameters**: `title` (path parameter)
- **Response**: List of matching books

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Description**: Register a new user
- **Body**:
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: User ID and success message

#### Login
- **POST** `/api/auth/login`
- **Description**: Login as a registered user
- **Body**:
  ```json
  {
    "username": "john_doe",
    "password": "password123"
  }
  ```
- **Response**: JWT token and user information

### Reviews

#### Get Book Reviews
- **GET** `/api/reviews/book/:bookId`
- **Description**: Get all reviews for a specific book
- **Parameters**: `bookId` (path parameter)
- **Response**: List of reviews with user information

#### Add/Modify Review (Protected)
- **POST** `/api/reviews/book/:bookId`
- **Description**: Add a new review or modify existing review
- **Headers**: `Authorization: Bearer <token>`
- **Parameters**: `bookId` (path parameter)
- **Body**:
  ```json
  {
    "rating": 5,
    "comment": "Great book! Highly recommended."
  }
  ```
- **Response**: Created/updated review

#### Delete Review (Protected)
- **DELETE** `/api/reviews/:reviewId`
- **Description**: Delete a review (only reviews created by the logged-in user)
- **Headers**: `Authorization: Bearer <token>`
- **Parameters**: `reviewId` (path parameter)
- **Response**: Success message

## Node.js Async Functions

The project includes async functions demonstrating different asynchronous patterns:

### Task 10: Get All Books (Async/Await)
```javascript
const { getAllBooks } = require('./scripts/asyncFunctions');
await getAllBooks();
```

### Task 11: Search by ISBN (Promises)
```javascript
const { searchByISBN } = require('./scripts/asyncFunctions');
await searchByISBN('978-0134685991');
```

### Task 12: Search by Author (Async/Await)
```javascript
const { searchByAuthor } = require('./scripts/asyncFunctions');
await searchByAuthor('Joshua Bloch');
```

### Task 13: Search by Title (Async/Await)
```javascript
const { searchByTitle } = require('./scripts/asyncFunctions');
await searchByTitle('Design Patterns');
```

### Running Async Function Tests

```bash
node scripts/testAsyncFunctions.js
```

Or run the examples directly:
```bash
node scripts/asyncFunctions.js
```

## Testing the API

### Using cURL

1. **Get all books:**
```bash
curl http://localhost:3000/api/books
```

2. **Search by ISBN:**
```bash
curl http://localhost:3000/api/books/isbn/978-0134685991
```

3. **Register a user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'
```

4. **Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test123"}'
```

5. **Add a review (with token):**
```bash
curl -X POST http://localhost:3000/api/reviews/book/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"rating":5,"comment":"Excellent book!"}'
```

## Project Structure

```
books/
├── database/
│   └── database.js          # Database setup and helpers
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── books.js             # Book routes
│   └── reviews.js           # Review routes
├── scripts/
│   ├── asyncFunctions.js    # Async functions with Axios
│   ├── initDatabase.js      # Database initialization
│   └── testAsyncFunctions.js # Test script for async functions
├── .gitignore
├── package.json
├── server.js                 # Main server file
└── README.md
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Axios** - HTTP client for async functions
- **dotenv** - Environment variables

## Database Schema

### Users Table
- `id` (INTEGER, PRIMARY KEY)
- `username` (TEXT, UNIQUE)
- `email` (TEXT, UNIQUE)
- `password` (TEXT, HASHED)
- `created_at` (DATETIME)

### Books Table
- `id` (INTEGER, PRIMARY KEY)
- `isbn` (TEXT, UNIQUE)
- `title` (TEXT)
- `author` (TEXT)
- `description` (TEXT)
- `price` (REAL)
- `stock` (INTEGER)
- `created_at` (DATETIME)

### Reviews Table
- `id` (INTEGER, PRIMARY KEY)
- `book_id` (INTEGER, FOREIGN KEY)
- `user_id` (INTEGER, FOREIGN KEY)
- `rating` (INTEGER, 1-5)
- `comment` (TEXT)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)
- UNIQUE(book_id, user_id)

## Notes

- All passwords are hashed using bcrypt before storage
- JWT tokens expire after 24 hours
- Each user can only have one review per book (can be updated)
- Users can only delete their own reviews
- ISBN search is exact match
- Author and Title searches use partial matching (LIKE query)

## License

ISC

