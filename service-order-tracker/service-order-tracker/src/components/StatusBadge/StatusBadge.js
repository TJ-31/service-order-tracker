import { STATUS_COLORS } from "./constants";

const statusColors = {
  SUCCESS: "green",
  FAILED: "red",
  PENDING: "orange",
};

const StatusBadge = ({ status }) => {
  return (
    <span style={{ color: statusColors[status] }}>
      {status}
    </span>
  );
};

export default StatusBadge;
