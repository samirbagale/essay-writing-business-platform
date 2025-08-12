import { createContext, useContext, useEffect, useState } from 'react';

const BaseInitialValues = {
  loading: false,
  setLoading: () => undefined,
};

const baseContext = createContext(BaseInitialValues);
const { Provider } = baseContext;

export const BaseProvider = ({ children }) => {
  const [loading, setLoading] = useState(BaseInitialValues.loading);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const values = {
    loading,
    setLoading,
  };

  if (!mounted) {
    return null;
  }

  return <Provider value={values}>{children}</Provider>;
};

export const useBaseContext = () => {
  const state = useContext(baseContext);
  return state;
};
