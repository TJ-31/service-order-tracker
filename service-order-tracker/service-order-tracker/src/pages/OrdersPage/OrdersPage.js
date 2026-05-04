import { useOrders } from "../../hooks/useOrders";
import OrderCard from "../../components/OrderCard";

const OrdersPage = ({ onSelectOrder }) => {
  const { orders, loading, error } = useOrders();

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Service Orders</h1>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} onClick={onSelectOrder} />
      ))}
    </div>
  );
};

export default OrdersPage;
