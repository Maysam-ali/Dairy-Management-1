import { useContext } from 'react';
import { DairyContext } from '../context/DairyContext';

export const useDairy = () => {
  const context = useContext(DairyContext);
  if (!context) {
    throw new Error('useDairy must be used within DairyProvider');
  }
  return context;
};
