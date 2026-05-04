const OrderDetailsPage = ({ order, onBack }) => {
  if (!order) return <p>No order selected</p>;

  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h2>{order.name}</h2>
      <p>Status: {order.status}</p>
      <pre>{JSON.stringify(order, null, 2)}</pre>
    </div>
  );
};

export default OrderDetailsPage;
