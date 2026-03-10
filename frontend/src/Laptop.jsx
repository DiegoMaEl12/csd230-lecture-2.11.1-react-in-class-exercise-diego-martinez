import { useState } from 'react';

function Laptop({ id, brand, model, price, quantity, storage, cpu, ram, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [temp, setTemp] = useState({ brand, model, price, quantity, storage, cpu, ram });

    const handleSave = () => {
        onUpdate(id, { ...temp, price: parseFloat(temp.price), id });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="book-row editing" style={{ border: '2px solid #6f42c1', margin: '10px 0', padding: '15px', borderRadius: '8px', backgroundColor: '#f3f0ff' }}>
                <input type="text" value={temp.brand} onChange={e => setTemp({...temp, brand: e.target.value})} />
                <input type="text" value={temp.cpu} onChange={e => setTemp({...temp, cpu: e.target.value})} placeholder="CPU" />
                <input type="number" value={temp.ram} onChange={e => setTemp({...temp, ram: e.target.value})} placeholder="RAM" />
                <button onClick={handleSave} style={{backgroundColor: '#6f42c1', color: 'white'}}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{backgroundColor: '#6c757d', color: 'white'}}>Cancel</button>
            </div>
        );
    }

    return (
        <div className="book-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', color: 'black'}}>
            <div style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0' }}>{brand} {model} (Laptop)</h3>
                <p style={{ margin: '5px 0' }}>
                    <strong>CPU:</strong> {cpu} | <strong>RAM:</strong> {ram}GB | <strong>Storage:</strong> {storage}GB
                </p>
                <p style={{ margin: '0' }}><strong>Price:</strong> ${price.toFixed(2)} | <strong>Stock:</strong> {quantity}</p>
            </div>
            <div>
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}
export default Laptop;