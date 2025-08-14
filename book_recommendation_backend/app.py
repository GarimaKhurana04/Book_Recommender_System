# Import necessary libraries
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import pickle
import numpy as np

# Initialize the Flask application
app = Flask(__name__)

# Enable CORS for the frontend application
# This is crucial for allowing your React app to make requests to this server
CORS(app)

# Global variables to store the loaded data
# We'll load these once when the server starts to improve performance
books = None
pt = None
similarity_scores = None

def load_data():
    """
    Loads the necessary data files from the pickle dumps.
    This function is called once when the application starts.
    """
    global books, pt, similarity_scores
    try:
        books = pickle.load(open('books.pkl', 'rb'))
        pt = pickle.load(open('pt.pkl', 'rb'))
        similarity_scores = pickle.load(open('similarity_scores.pkl', 'rb'))
        print("Data loaded successfully!")
    except FileNotFoundError:
        print("Error: Pickle files not found. Make sure 'books.pkl', 'pt.pkl', and 'similarity_scores.pkl' are in the same directory.")
    except Exception as e:
        print(f"An error occurred while loading data: {e}")

@app.route('/recommend', methods=['POST'])
def recommend_book():
    """
    This is our main API endpoint. It takes a book title and returns a list of recommendations.
    """
    try:
        # Get the book title from the request's JSON body
        user_input = request.json.get('book_name')
        if not user_input:
            return jsonify({'error': 'No book title provided'}), 400

        # Find the index of the book in the pivot table (pt)
        try:
            index = np.where(pt.index == user_input)[0][0]
        except IndexError:
            return jsonify({'error': f"Book '{user_input}' not found in the database. Please try a different book."}), 404

        # Get the similarity scores for the given book
        similar_items = sorted(list(enumerate(similarity_scores[index])), key=lambda x: x[1], reverse=True)[1:6]

        # Extract the recommended book details and format the response
        data = []
        for i in similar_items:
            item = []
            temp_df = books[books['Book-Title'] == pt.index[i[0]]]
            item.extend(list(temp_df.drop_duplicates('Book-Title')['Book-Title'].values))
            item.extend(list(temp_df.drop_duplicates('Book-Title')['Book-Author'].values))
            item.extend(list(temp_df.drop_duplicates('Book-Title')['Image-URL-M'].values))
            data.append({
                "Book-Title": item[0],
                "Book-Author": item[1],
                "Image-URL-M": item[2]
            })

        return jsonify({'recommendations': data})

    except Exception as e:
        # Catch any unexpected errors and return a server error message
        return jsonify({'error': f'An internal server error occurred: {e}'}), 500

# Run the application
if __name__ == '__main__':
    load_data()
    app.run(debug=True, host='0.0.0.0', port=5000)