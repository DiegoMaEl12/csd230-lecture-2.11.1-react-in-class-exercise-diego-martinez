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
import Phone from "./Phone.jsx";
import PhoneForm from "./PhoneForm.jsx";
import Laptop from "./Laptop.jsx";
import LaptopForm from "./LaptopForm.jsx";

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);
    const [phones, setPhones] = useState([]);
    const [laptops, setLaptops] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchBooks = fetch('/api/books').then(res => res.json());
        const fetchMags = fetch('/api/magazines').then(res => res.json());
        const fetchPhones = fetch('/api/phones').then(res => res.json());
        const fetchLaptops = fetch('/api/laptops').then(res => res.json());

        Promise.all([fetchBooks, fetchMags, fetchPhones, fetchLaptops])
            .then(([bookData, magData, phoneData, laptopData]) => {
                setBooks(bookData);
                setMagazines(magData);
                setPhones(phoneData);
                setLaptops(laptopData)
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

    // Phone Logic
    const handleAddPhone = (newPhone) => {
        if (newPhone && newPhone.id) {
            setPhones(prev => [...prev, newPhone]);
        }
    };
    const handleDeletePhone = (id) => {
        if (!window.confirm("Delete this phone?")) return;
        fetch(`/api/phones/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setPhones(phones.filter(p => p.id !== id)); });
    };
    const handleUpdatePhone = (id, updatedData) => {
        fetch(`/api/phones/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(saved => setPhones(phones.map(p => p.id === id ? saved : p)));
    }

    // Laptop Logic
    const handleAddLaptop = (newLaptop) => {
        if (newLaptop && newLaptop.id) {
            setLaptops(prev => [...prev, newLaptop]);
        }
    };
    const handleDeleteLaptop = (id) => {
        if (!window.confirm("Delete this laptop?")) return;
        fetch(`/api/laptops/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setLaptops(laptops.filter(l => l.id !== id)); });
    }
    const handleUpdateLaptop = (id, updatedData) => {
        fetch(`/api/laptops/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(saved => setLaptops(laptops.map(l => l.id === id ? saved : l)));
    }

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
                <Route path="/phones" element={
                    <div>
                        <h1>Phone Inventory</h1>
                        {phones.length === 0 ? <p>No phones found.</p> :
                            phones.map(p => <Phone key={p.id} {...p} onDelete={handleDeletePhone} onUpdate={handleUpdatePhone} />)
                        }
                    </div>
                } />
                <Route path="/add-phone" element={<PhoneForm onPhoneAdded={handleAddPhone} />} />
                <Route path="/laptops" element={
                    <div>
                        <h1>Laptop Inventory</h1>
                        {laptops.length === 0 ? <p>No laptops found.</p> :
                            laptops.map(l => <Laptop key={l.id} {...l} onDelete={handleDeleteLaptop} onUpdate={handleUpdateLaptop} />)
                        }
                    </div>
                } />
                <Route path="/add-laptop" element={<LaptopForm onLaptopAdded={handleAddLaptop} />} />
            </Routes>
        </div>
    )
}

export default App;