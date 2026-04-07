function BillingDetails ({ data}) {
    return (
        <div>
            <h2>Billing Details</h2>
            <p>Product: {data.productName}</p>
            <p>Quantity: {data.quantity}</p>
            <p>Unit Price: {data.price}</p>
            <p>Total: {data.total}</p>
            
        </div>
    );
}

export default BillingDetails;