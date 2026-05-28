const DebugPanel = ({ data, error, loading }) => {
  return (
    <div style={{ border: "1px solid black", padding: "10px", marginTop: "20px" }}>
      <h3>Debug Panel</h3>
      <p><strong>Loading:</strong> {loading.toString()}</p>
      <p><strong>Error:</strong> {error || "None"}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default DebugPanel;