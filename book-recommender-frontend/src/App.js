import React, { useState, useEffect } from "react";

// Main App component
const App = () => {
  // State variables for managing the app's data and UI
  const [searchTerm, setSearchTerm] = useState(""); // Stores the value of the search input
  const [recommendedBooks, setRecommendedBooks] = useState([]); // Stores the list of recommended books
  const [popularBooks, setPopularBooks] = useState([]); // Stores the list of popular books to show initially
  const [loading, setLoading] = useState(true); // Manages the loading state
  const [error, setError] = useState(null); // Stores any error messages

  // Placeholder for the backend API URL. This should match the port your Flask app is running on.
  const API_URL = "http://localhost:5000";

  // useEffect hook to fetch popular books on component mount
  useEffect(() => {
    // We'll still show some hardcoded popular books initially
    const mockPopularBooks = [
      {
        "Book-Title": "The Alchemist",
        "Book-Author": "Paulo Coelho",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0061120081.01.MZZZZZZZ.jpg",
      },
      {
        "Book-Title": "The Catcher in the Rye",
        "Book-Author": "J.D. Salinger",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0316769177.01.MZZZZZZZ.jpg",
      },
      {
        "Book-Title": "Harry Potter and the Sorcerer's Stone (Book 1)",
        "Book-Author": "J.K. Rowling",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0590353403.01.MZZZZZZZ.jpg",
      },
      {
        "Book-Title": "To Kill a Mockingbird",
        "Book-Author": "Harper Lee",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0446310786.01.MZZZZZZZ.jpg",
      },
      {
        "Book-Title": "1984",
        "Book-Author": "George Orwell",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0451524934.01.MZZZZZZZ.jpg",
      },
      {
        "Book-Title": "Pride and Prejudice",
        "Book-Author": "Jane Austen",
        "Image-URL-M":
          "http://images.amazon.com/images/P/0679783261.01.MZZZZZZZ.jpg",
      },
    ];
    setPopularBooks(mockPopularBooks);
    setLoading(false);
  }, []);

  // Function to handle the search form submission
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setError("Please enter a book title to search.");
      setRecommendedBooks([]);
      return;
    }

    setLoading(true);
    setError(null);
    setRecommendedBooks([]); // Clear previous recommendations

    try {
      // Make a real fetch call to the Flask backend
      const response = await fetch(`${API_URL}/recommend`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ book_name: searchTerm.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong on the server.");
      }

      if (data.recommendations && data.recommendations.length > 0) {
        setRecommendedBooks(data.recommendations);
        setPopularBooks([]); // Hide popular books when recommendations are shown
      } else {
        setError(
          "No recommendations found for this book. Try a different title."
        );
        setRecommendedBooks([]);
      }
    } catch (err) {
      setError(`Failed to fetch recommendations: ${err.message}`);
      setRecommendedBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // Render a single book card
  const BookCard = ({ book }) => (
    <div className="relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer group">
      <img
        src={book["Image-URL-M"]}
        alt={book["Book-Title"]}
        className="w-full h-80 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/600x400/e5e7eb/4b5563?text=Image+Not+Found";
        }}
      />
      <div className="p-4 bg-white transition-colors duration-300 group-hover:bg-blue-50">
        <h3 className="text-lg font-bold text-gray-900 truncate">
          {book["Book-Title"]}
        </h3>
        <p className="text-sm text-gray-500">{book["Book-Author"]}</p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div className="text-white">
          <h3 className="text-lg font-bold">{book["Book-Title"]}</h3>
          <p className="text-sm">{book["Book-Author"]}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen font-sans antialiased text-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-extrabold text-blue-900 mb-2 drop-shadow-md">
            Book <span className="text-blue-500">Recommender</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium">
            Discover your next favorite read, powered by your curiosity.
          </p>
        </header>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-16">
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-stretch sm:space-x-4 space-y-4 sm:space-y-0"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for a book title..."
              className="flex-grow p-4 text-gray-700 border-2 border-gray-300 rounded-full focus:outline-none focus:border-blue-500 shadow-md transition-all duration-300"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center space-x-2 font-semibold"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span>Search</span>
            </button>
          </form>
        </div>

        {/* Main Content Area */}
        <main className="container mx-auto">
          {loading ? (
            // Loading spinner
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
            </div>
          ) : error ? (
            // Error message
            <div className="text-center text-red-500 p-6 rounded-xl bg-red-100 max-w-lg mx-auto shadow-md">
              <p className="font-bold text-xl mb-2">Oops! An Error Occurred.</p>
              <p>{error}</p>
            </div>
          ) : (
            <div>
              {/* Conditional Rendering: Show popular books or recommendations */}
              {recommendedBooks.length > 0 ? (
                <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
                  Recommendations for{" "}
                  <span className="text-blue-500">'{searchTerm}'</span>
                </h2>
              ) : (
                <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
                  Popular Books
                </h2>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {recommendedBooks.length > 0
                  ? recommendedBooks.map((book, index) => (
                      <BookCard key={index} book={book} />
                    ))
                  : popularBooks.map((book, index) => (
                      <BookCard key={index} book={book} />
                    ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
