// frontend/src/Navbar.jsx
import { Link } from 'react-router';

function Navbar() {
    return (
        <nav style={{
            padding: '1rem',
            backgroundColor: '#222',
            color: 'white',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '15px',
            borderRadius: '8px'
        }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
            <span style={{color: '#555'}}>|</span>
            <Link to="/books" style={{ color: '#add8e6', textDecoration: 'none' }}>📚 Books Inventory</Link>
            <Link to="/add-book" style={{ color: '#add8e6', textDecoration: 'none' }}>➕ Add Book</Link>
            <span style={{color: '#555'}}>|</span>
            <Link to="/magazines" style={{ color: '#90ee90', textDecoration: 'none' }}>📰 Magazine Inventory</Link>
            <Link to="/add-magazine" style={{ color: '#90ee90', textDecoration: 'none' }}>➕ Add Magazine</Link>
        </nav>
    );
}

export default Navbar;