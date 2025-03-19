export async function pollApi<T>(
  apiFunction: () => Promise<T>,
  intervalMs: number,
  callback?: (data: T) => void,
): Promise<NodeJS.Timeout> {
  const data = await apiFunction();

  if (callback) callback(data);

  const intervalId = setInterval(() => {
    apiFunction()
      .then((data) => {
        if (callback) callback(data);
      })
      .catch((error) => {
        console.error("Error polling data:", error);
      });
  }, intervalMs);

  return intervalId;
}
