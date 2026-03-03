import { useState } from 'react';
import { useNavigate } from 'react-router';

function MagazineForm({ onMagazineAdded }) {
    const navigate = useNavigate();

    // Function to get current time in local format for the input
    const getCurrentDateTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        return now.toISOString().slice(0, 16); // Returns "YYYY-MM-DDTHH:mm"
    };

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        copies: '',
        orderQty: '',
        currentIssue: getCurrentDateTime()
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // 1. Ensure the date string includes seconds for the backend pattern
        // Backend expects: yyyy-MM-dd'T'HH:mm:ss
        let timestamp = formData.currentIssue;
        if (timestamp.length === 16) {
            timestamp += ":00"; // Add seconds if they are missing
        }

        const payload = {
            title: formData.title,
            // 2. Use Number() and handle empty cases to avoid sending null/NaN
            price: formData.price ? parseFloat(formData.price) : 0.0,
            copies: formData.copies ? parseInt(formData.copies) : 0,
            orderQty: formData.orderQty ? parseInt(formData.orderQty) : 0,
            currentIssue: timestamp
        };

        console.log("Sending payload:", payload);

        fetch('/api/magazines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })
            .then(async res => {
                if (!res.ok) {
                    const text = await res.text();
                    throw new Error(text);
                }
                return res.json();
            })
            .then(savedMag => {
                alert("Magazine Added with Timestamp!");
                onMagazineAdded(savedMag);
                navigate('/magazines');
            })
            .catch(err => {
                console.error("Submission error:", err);
                alert("Error: " + err.message);
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid green', padding: '20px', borderRadius: '10px', backgroundColor: 'white', color: 'black' }}>
            <h2 style={{color: 'green'}}>Create New Magazine</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{textAlign: 'left'}}>
                    <label>Magazine Title:</label>
                    <input type="text" style={{width: '100%', padding: '8px'}} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                </div>

                <div style={{display: 'flex', gap: '10px'}}>
                    <div style={{flex: 1, textAlign: 'left'}}>
                        <label>Price ($):</label>
                        <input type="number" step="0.01" style={{width: '100%', padding: '8px'}} value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                    </div>
                    <div style={{flex: 1, textAlign: 'left'}}>
                        <label>Issue Date & Time:</label>
                        <input
                            type="datetime-local"
                            style={{width: '100%', padding: '8px'}}
                            value={formData.currentIssue}
                            onChange={e => setFormData({...formData, currentIssue: e.target.value})}
                            required
                        />
                    </div>
                </div>

                <div style={{display: 'flex', gap: '10px'}}>
                    <div style={{flex: 1, textAlign: 'left'}}>
                        <label>Initial Stock:</label>
                        <input type="number" style={{width: '100%', padding: '8px'}} value={formData.copies} onChange={e => setFormData({...formData, copies: e.target.value})} required />
                    </div>
                    <div style={{flex: 1, textAlign: 'left'}}>
                        <label>Order Quantity:</label>
                        <input type="number" style={{width: '100%', padding: '8px'}} value={formData.orderQty} onChange={e => setFormData({...formData, orderQty: e.target.value})} required />
                    </div>
                </div>

                <button type="submit" style={{backgroundColor: 'green', color: 'white', padding: '10px', fontWeight: 'bold'}}>
                    Save Magazine to Database
                </button>
            </div>
        </form>
    );
}

export default MagazineForm;