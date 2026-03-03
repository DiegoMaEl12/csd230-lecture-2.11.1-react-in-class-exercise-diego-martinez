import { useState } from 'react';

function Magazine({ id, title, price, copies, orderQty, currentIssue, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempData, setTempData] = useState({ title, price, copies, orderQty, currentIssue });

    const handleSave = () => {
        onUpdate(id, { ...tempData, price: parseFloat(tempData.price), id });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="book-row editing" style={{ border: '2px solid #28a745', margin: '10px 0', padding: '15px', borderRadius: '8px', backgroundColor: '#f0fff4' }}>
                <input type="text" value={tempData.title} onChange={(e) => setTempData({...tempData, title: e.target.value})} placeholder="Title" />
                <input type="number" value={tempData.price} onChange={(e) => setTempData({...tempData, price: e.target.value})} placeholder="Price" />
                <input type="number" value={tempData.orderQty} onChange={(e) => setTempData({...tempData, orderQty: e.target.value})} placeholder="Order Qty" />
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d' }}>Cancel</button>
            </div>
        );
    }

    return (
        <div className="book-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', color: 'black'}}>
            <div style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0' }}>{title} (Magazine)</h3>
                <p style={{ margin: '5px 0' }}>
                    <strong>Price:</strong> ${price.toFixed(2)} | <strong>Stock:</strong> {copies} | <strong>Order Qty:</strong> {orderQty}
                </p>
                <small>Issue: {new Date(currentIssue).toLocaleDateString()}</small>
            </div>
            <div>
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}

export default Magazine;