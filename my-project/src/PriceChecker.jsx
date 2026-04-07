import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

function PriceChecker() {
    const [data, setData] = useState(null);

    useEffect(() => {
        document.title = "Price Checker";
    }, []);

    return (
        <div>
            <h1>Price Checker</h1>

            <ProductDetails setData={setData} />

            {data && <BillingDetails data={data} />}
        </div>
    );
}

export default PriceChecker;