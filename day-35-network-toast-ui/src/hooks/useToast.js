import { useState, useCallback } from 'react';

export function useToast() {
  const [message, setMessage] = useState(null);
  const show = useCallback((msg, ms = 2500) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), ms);
  }, []);
  return { message, show };
}
