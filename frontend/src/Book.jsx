function Book(props) {
    return (
        <div className="book-card" style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{props.title}</h3>
            <p>Author: {props.author}</p>
            <p>Price: ${props.price}</p>
            <button onClick={() => props.onSell(props.id)}>Sell Copy</button>
        </div>
    );
}

export default Book;