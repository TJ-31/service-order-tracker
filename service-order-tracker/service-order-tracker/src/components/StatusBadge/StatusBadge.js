import { STATUS_COLORS } from "./constants";

const StatusBadge = ({ status }) => {
  return <span style={{ color: STATUS_COLORS[status] }}>{status}</span>;
};

export default StatusBadge;
