import { useEffect, useState } from "react";

export function useAsync(asyncFn, { initialData = null } = {}) {
  const [data, setData] = useState(initialData);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    asyncFn()
      .then(({ data, error }) => {
        setData(data);
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [asyncFn]);

  return { data, error, loading };
}
