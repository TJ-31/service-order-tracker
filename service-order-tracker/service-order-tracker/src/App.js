import { useState } from "react";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";

function App() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      {!selectedOrder ? (
        <OrdersPage onSelectOrder={setSelectedOrder} />
      ) : (
        <OrderDetailsPage
          order={selectedOrder}
          onBack={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

export default App;
