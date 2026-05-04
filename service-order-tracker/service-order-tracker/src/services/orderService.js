export const fetchOrders = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const mockData = [
        { id: 1, name: "Order 1", status: "SUCCESS" },
        { id: 2, name: "Order 2", status: "FAILED" },
        { id: 3, name: "Order 3", status: "PENDING" },
      ];

      // Simulate random failure
      const shouldFail = false;

      if (shouldFail) {
        reject("API Error: Failed to fetch orders");
      } else {
        resolve(mockData);
      }
    }, 1000);
  });
};
