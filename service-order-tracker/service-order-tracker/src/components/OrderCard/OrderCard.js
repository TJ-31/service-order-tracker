import StatusBadge from "../StatusBadge";
import { LABELS } from "./constants";

const OrderCard = ({ order, onClick }) => {
  return (
    <div
      onClick={() => onClick(order)}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        cursor: "pointer",
      }}
    >
      <h3>
        {LABELS.TITLE}: {order.name}
      </h3>
      <StatusBadge status={order.status} />
    </div>
  );
};

export default OrderCard;
