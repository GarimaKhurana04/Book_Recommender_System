// BookDetailsModal.js
import React from "react";
import { X, Star, Calendar, Building, ExternalLink } from "lucide-react";

function BookDetailsModal({ book, isOpen, onClose }) {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Book Details</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={book.image}
              alt={book.title}
              className="w-48 h-72 object-cover rounded-lg shadow-md mx-auto md:mx-0"
            />

            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">{book.title}</h3>
              <p className="text-lg text-gray-600 mb-4">{book.author}</p>

              <div className="space-y-3">
                {book.year && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">
                      Published: {book.year}
                    </span>
                  </div>
                )}

                {book.publisher && (
                  <div className="flex items-center gap-2">
                    <Building className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{book.publisher}</span>
                  </div>
                )}

                {book.avgRating && (
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-medium">
                      {book.avgRating.toFixed(1)}
                    </span>
                    <span className="text-gray-500">
                      ({book.numRatings} ratings)
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  View on Amazon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// FilterBar.js
import React from "react";
import { Filter, SortDesc } from "lucide-react";

function FilterBar({ onSortChange, onFilterChange, sortBy, filterBy }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-wrap gap-4 items-center">
      <div className="flex items-center gap-2">
        <SortDesc className="w-5 h-5 text-gray-500" />
        <label className="text-sm font-medium text-gray-700">Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="rating">Highest Rated</option>
          <option value="popularity">Most Popular</option>
          <option value="title">Title A-Z</option>
          <option value="author">Author A-Z</option>
          <option value="year">Newest First</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Filter className="w-5 h-5 text-gray-500" />
        <label className="text-sm font-medium text-gray-700">Filter by:</label>
        <select
          value={filterBy}
          onChange={(e) => onFilterChange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Books</option>
          <option value="fiction">Fiction</option>
          <option value="non-fiction">Non-Fiction</option>
          <option value="mystery">Mystery</option>
          <option value="romance">Romance</option>
          <option value="sci-fi">Science Fiction</option>
        </select>
      </div>
    </div>
  );
}

// UserRating.js
import React, { useState } from "react";
import { Star } from "lucide-react";

function UserRating({ bookTitle, onRate }) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleRate = (ratingValue) => {
    setRating(ratingValue);
    onRate(bookTitle, ratingValue);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Rate this book:</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRate(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            className="transition-colors hover:scale-110"
          >
            <Star
              className={`w-5 h-5 ${
                star <= (hoveredRating || rating)
                  ? "text-yellow-500 fill-current"
                  : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// WishlistButton.js
import React, { useState } from "react";
import { Heart } from "lucide-react";

function WishlistButton({ book, onToggleWishlist }) {
  const [isInWishlist, setIsInWishlist] = useState(false);

  const handleToggle = () => {
    setIsInWishlist(!isInWishlist);
    onToggleWishlist(book, !isInWishlist);
  };

  return (
    <button
      onClick={handleToggle}
      className={`p-2 rounded-full transition-colors ${
        isInWishlist
          ? "bg-red-100 text-red-600 hover:bg-red-200"
          : "bg-gray-100 text-gray-400 hover:bg-gray-200"
      }`}
      title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`} />
    </button>
  );
}

// StatisticsPanel.js
import React from "react";
import { BookOpen, Users, Star, TrendingUp } from "lucide-react";

function StatisticsPanel({ stats }) {
  const statisticItems = [
    {
      icon: BookOpen,
      label: "Total Books",
      value: stats.totalBooks?.toLocaleString() || "0",
      color: "blue",
    },
    {
      icon: Users,
      label: "Active Users",
      value: stats.totalUsers?.toLocaleString() || "0",
      color: "green",
    },
    {
      icon: Star,
      label: "Average Rating",
      value: stats.averageRating?.toFixed(1) || "0.0",
      color: "yellow",
    },
    {
      icon: TrendingUp,
      label: "Recommendations Given",
      value: stats.recommendationsCount?.toLocaleString() || "0",
      color: "purple",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statisticItems.map((item, index) => {
        const IconComponent = item.icon;
        const colorClasses = {
          blue: "bg-blue-100 text-blue-600",
          green: "bg-green-100 text-green-600",
          yellow: "bg-yellow-100 text-yellow-600",
          purple: "bg-purple-100 text-purple-600",
        };

        return (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {item.label}
                </p>
                <p className="text-2xl font-bold text-gray-800">{item.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${colorClasses[item.color]}`}>
                <IconComponent className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// SearchFilters.js
import React from "react";
import { Calendar, Star, Filter } from "lucide-react";

function SearchFilters({ filters, onFiltersChange }) {
  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-500" />
        <h3 className="font-semibold text-gray-800">Advanced Filters</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Year Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Publication Year
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="From"
              value={filters.yearFrom || ""}
              onChange={(e) => handleFilterChange("yearFrom", e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="To"
              value={filters.yearTo || ""}
              onChange={(e) => handleFilterChange("yearTo", e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Rating Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Star className="w-4 h-4 inline mr-1" />
            Minimum Rating
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={filters.minRating || 0}
            onChange={(e) =>
              handleFilterChange("minRating", parseFloat(e.target.value))
            }
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span className="font-medium">{filters.minRating || 0}</span>
            <span>5</span>
          </div>
        </div>

        {/* Author Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Author
          </label>
          <input
            type="text"
            placeholder="Search by author..."
            value={filters.author || ""}
            onChange={(e) => handleFilterChange("author", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={() => onFiltersChange({})}
          className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}

export {
  BookDetailsModal,
  FilterBar,
  UserRating,
  WishlistButton,
  StatisticsPanel,
  SearchFilters,
};
