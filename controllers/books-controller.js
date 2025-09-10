const IssuedBookDTO = require("../dtos/book-dto");
const { UserModel, BookModel } = require("../models");

exports.getAllBooks = async (req, res) => {
  try {
    const allBooks = await BookModel.find();

    if (allBooks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books found in the library.",
      });
    }

    return res.status(200).json({
      success: true,
      data: allBooks,
    });
  } catch (error) {
    console.error("Error fetching all books:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while retrieving books.",
    });
  }
};

exports.getSingleBookById = async (req, res) => {
  const { bookid } = req.params;

  try {
    const book = await BookModel.findById(bookid);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found with the provided ID.",
      });
    }

    return res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.error(`Error fetching book with ID ${bookid}:`, error);
    return res.status(500).json({
      success: false,
      message: "Server error while retrieving the book.",
    });
  }
};

exports.getAllIssuedBooks = async (req, res) => {
  try {
    const users = await UserModel.find({ issuedBook: { $exists: true } }).populate("issuedBook");

    const issuedBooks = users
      .filter((user) => user.issuedBook)
      .map((user) => new IssuedBookDTO(user));

    if (issuedBooks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books have been issued yet.",
      });
    }

    return res.status(200).json({
      success: true,
      data: issuedBooks,
    });
  } catch (error) {
    console.error("Error fetching issued books:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while retrieving issued books.",
    });
  }
};
