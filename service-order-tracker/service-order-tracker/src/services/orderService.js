export const fetchOrders = async () => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  const data = await response.json();

  return data.slice(0, 5).map((item) => ({
    id: item.id,
    name: item.title,
    status: ["SUCCESS", "FAILED", "PENDING"][
      Math.floor(Math.random() * 3)
    ],
  }));
};