const {onRequest} = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const cors = require("cors")({origin: true});

admin.initializeApp();

const countBooks = onRequest((request, response) => {
  cors(request, response, async () => {
    try {
      const db = admin.firestore();
      const booksCollection = db.collection("books");
      const snapshot = await booksCollection.get();
      const count = snapshot.size;

      response.status(200).json({count: count});
    } catch (error) {
      console.error("Error counting books:", error);
      response.status(500).json({error: "Failed to count books"});
    }
  });
});

/**
 * Cloud Function to add a book to Firestore
 * @param {Object} request - The request object
 * @param {Object} response - The response object
 */
const addBook = onRequest((request, response) => {
  cors(request, response, async () => {
    try {
      const db = admin.firestore();
      const booksCollection = db.collection("books");

      // Get data from request body
      const {isbn, name} = request.body;

      // Validate input
      if (!isbn || !name) {
        return response.status(400).json({
          error: "ISBN and name are required",
        });
      }

      // Convert isbn to number
      const isbnNumber = Number(isbn);
      if (isNaN(isbnNumber)) {
        return response.status(400).json({
          error: "ISBN must be a valid number",
        });
      }

      // Add book to Firestore
      const docRef = await booksCollection.add({
        isbn: isbnNumber,
        name: name.toUpperCase(), // Convert name to uppercase
      });

      response.status(200).json({
        success: true,
        message: "Book added successfully",
        id: docRef.id,
      });
    } catch (error) {
      console.error("Error adding book:", error);
      response.status(500).json({error: "Failed to add book"});
    }
  });
});

/**
 * Cloud Function to get all books from Firestore
 * @param {Object} request - The request object
 * @param {Object} response - The response object
 */
const getAllBooks = onRequest((request, response) => {
  cors(request, response, async () => {
    try {
      const db = admin.firestore();
      const booksCollection = db.collection("books");
      const snapshot = await booksCollection.get();

      const books = [];
      snapshot.forEach((doc) => {
        books.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      response.status(200).json({
        books: books,
        total: books.length,
      });
    } catch (error) {
      console.error("Error getting all books:", error);
      response.status(500).json({error: "Failed to get books"});
    }
  });
});

module.exports = {
  countBooks,
  addBook,
  getAllBooks,
};
