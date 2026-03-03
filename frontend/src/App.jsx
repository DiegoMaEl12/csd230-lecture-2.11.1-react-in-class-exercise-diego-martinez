// frontend/src/App.jsx
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './Navbar.jsx'
import Home from './Home.jsx'
import Book from './Book.jsx'
import BookForm from './BookForm.jsx'
import Magazine from "./Magazine.jsx";
import MagazineForm from "./MagazineForm.jsx";
import './App.css'

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooks = fetch('/api/books').then(res => res.json());
        const fetchMags = fetch('/api/magazines').then(res => res.json());

        Promise.all([fetchBooks, fetchMags])
            .then(([bookData, magData]) => {
                setBooks(bookData);
                setMagazines(magData);
                setLoading(false);
            })
            .catch(err => console.error("Error fetching data:", err));
    }, []);

    // Book Logic
    const handleAddBook = (newBook) => setBooks([...books, newBook]);
    const handleDeleteBook = (id) => {
        if (!window.confirm("Delete this book?")) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setBooks(books.filter(b => b.id !== id)); });
    };
    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(saved => setBooks(books.map(b => b.id === id ? saved : b)));
    };

    // Magazine Logic
    const handleAddMag = (newMag) => setMagazines([...magazines, newMag]);
    const handleDeleteMag = (id) => {
        if (!window.confirm("Delete this magazine?")) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setMagazines(magazines.filter(m => m.id !== id)); });
    };
    const handleUpdateMag = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(saved => setMagazines(magazines.map(m => m.id === id ? saved : m)));
    };

    if (loading) return <h2>Loading Inventory...</h2>;

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />

                {/* SEPARATED BOOK ROUTES */}
                <Route path="/books" element={
                    <div>
                        <h1>Book Inventory</h1>
                        {books.length === 0 ? <p>No books found.</p> :
                            books.map(b => <Book key={b.id} {...b} onDelete={handleDeleteBook} onUpdate={handleUpdateBook} />)
                        }
                    </div>
                } />
                <Route path="/add-book" element={<BookForm onBookAdded={handleAddBook} />} />

                {/* SEPARATED MAGAZINE ROUTES */}
                <Route path="/magazines" element={
                    <div>
                        <h1>Magazine Inventory</h1>
                        {magazines.length === 0 ? <p>No magazines found.</p> :
                            magazines.map(m => <Magazine key={m.id} {...m} onDelete={handleDeleteMag} onUpdate={handleUpdateMag} />)
                        }
                    </div>
                } />
                <Route path="/add-magazine" element={<MagazineForm onMagazineAdded={handleAddMag} />} />
            </Routes>
        </div>
    )
}

export default App;