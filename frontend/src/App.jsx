import { useState, useEffect } from 'react'
import Book from './Book'
import BookForm from './BookForm' // 1. Import the form
import './App.css'

function App() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/books')
            .then(res => res.json())
            .then(data => {
                setBooks(data);
                setLoading(false);
            });
    }, []);

    // 2. This function runs after the POST request is successful
    const handleAddBook = (newlySavedBook) => {
        // Add the new book to our local list so the UI updates instantly
        setBooks([...books, newlySavedBook]);
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div className="app-container">
            <h1>Bookstore Inventory</h1>

            {/* 3. Render the Form and pass the callback function */}
            <BookForm onBookAdded={handleAddBook} />

            <div className="book-list">
                {books.map((b) => (
                    <Book key={b.id} title={b.title} author={b.author} price={b.price} />
                ))}
            </div>
        </div>
    )
}

export default App