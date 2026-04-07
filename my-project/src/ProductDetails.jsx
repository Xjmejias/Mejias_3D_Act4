import { useState } from 'react';

function ProductDetails({ setData }) {
    const [productName, setProductName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");

    const handleCalculate = () => {
        const totalPrice = quantity * price;
        setData({ productName, quantity, price, total });
    };

    const handleReset = () => {
        setProductName("");
        setQuantity("");
        setPrice("");
        setData(null);
    };

    return (
        <div>
            <input type="text" placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)} />
            <input type="number" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            <input type="number" placeholder="UnitPrice" value={price} onChange={(e) => setPrice(e.target.value)} />
            <button onClick={handleCalculate}>Calculate</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}

export default ProductDetails;