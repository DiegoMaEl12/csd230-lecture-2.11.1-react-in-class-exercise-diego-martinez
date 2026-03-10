import { useState } from 'react';

function Phone({ id, brand, model, price, quantity, storage, os, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [temp, setTemp] = useState({ brand, model, price, quantity, storage, os });

    const handleSave = () => {
        onUpdate(id, { ...temp, price: parseFloat(temp.price), id });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="book-row editing" style={{ border: '2px solid #fd7e14', margin: '10px 0', padding: '15px', borderRadius: '8px', backgroundColor: '#fff4e6' }}>
                <input type="text" value={temp.brand} onChange={e => setTemp({...temp, brand: e.target.value})} placeholder="Brand" />
                <input type="text" value={temp.model} onChange={e => setTemp({...temp, model: e.target.value})} placeholder="Model" />
                <input type="number" value={temp.price} onChange={e => setTemp({...temp, price: e.target.value})} placeholder="Price" />
                <input type="text" value={temp.os} onChange={e => setTemp({...temp, os: e.target.value})} placeholder="OS" />
                <button onClick={handleSave} style={{backgroundColor: '#fd7e14', color: 'white'}}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{backgroundColor: '#6c757d', color: 'white'}}>Cancel</button>
            </div>
        );
    }

    return (
        <div className="book-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', color: 'black'}}>
            <div style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0' }}>{brand} {model}</h3>
                <p style={{ margin: '5px 0' }}>
                    <strong>OS:</strong> {os} | <strong>Storage:</strong> {storage}GB | <strong>Price:</strong> ${price.toFixed(2)}
                </p>
                <small>Stock: {quantity}</small>
            </div>
            <div>
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}
export default Phone;