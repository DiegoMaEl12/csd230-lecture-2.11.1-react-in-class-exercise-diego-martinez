import { useState } from 'react';
import { useNavigate } from 'react-router';

function LaptopForm({ onLaptopAdded }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ brand: '', model: '', price: '', quantity: '', storage: '', cpu: '', ram: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = { ...formData,
            price: parseFloat(formData.price) || 0.0,
            quantity: parseInt(formData.quantity) || 0,
            storage: parseInt(formData.storage) || 0,
            ram: parseInt(formData.ram) || 0
        };

        fetch('/api/laptops', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })
            .then(res => res.json())
            .then(data => {
                onLaptopAdded(data);
                navigate('/laptops');
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid #fd7e14', padding: '20px', borderRadius: '10px', backgroundColor: 'white', color: 'black' }}>
            <h2 style={{color: '#fd7e14'}}>Add New Laptop</h2>
            <input type="text" placeholder="Brand" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} required />
            <input type="text" placeholder="Model" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} required />
            <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            <input type="number" placeholder="Storage (GB)" value={formData.storage} onChange={e => setFormData({...formData, storage: e.target.value})} required />
            <input type="text" placeholder="CPU" value={formData.cpu} onChange={e => setFormData({...formData, cpu: e.target.value})} required />
            <input type="number" placeholder="RAM (GB)" value={formData.ram} onChange={e => setFormData({...formData, ram: e.target.value})} required />
            <input type="number" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} required />
            <button type="submit" style={{backgroundColor: '#fd7e14', color: 'white'}}>Save Laptop</button>
        </form>
    );
}
export default LaptopForm;