import { useContext, useEffect } from 'react';
import { LocationContext } from '../context/LocationContext';

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }

  useEffect(() => {
    context.getUserLocation();
  }, []);

  return context;
}
