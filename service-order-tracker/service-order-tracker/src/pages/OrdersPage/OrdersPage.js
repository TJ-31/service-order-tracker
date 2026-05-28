import { useOrders } from "../../hooks/useOrders";
import OrderCard from "../../components/OrderCard";
import DebugPanel from "../../components/DebugPanel/DebugPanel";

const OrdersPage = ({ onSelectOrder }) => {
  const {
    data: orders = [],
    isLoading: loading,
    error,
  } = useOrders();

  console.log("orders:", orders);
  console.log("loading:", loading);
  console.log("error:", error);

  if (loading) {
    return <p>Loading orders...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: "red" }}>
          {error.message}
        </p>

        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Service Orders</h1>

      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          onClick={() => onSelectOrder(order)}
        />
      ))}

      <DebugPanel
        data={orders}
        error={error?.message}
        loading={loading}
      />
    </div>
  );
};

export default OrdersPage;