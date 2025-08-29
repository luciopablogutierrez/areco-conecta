'use client';

import { useState, useEffect } from 'react';

const TOUR_COMPLETED_KEY = 'areco-conecta-tour-completed';

export const useProductTour = () => {
  const [run, setRun] = useState(false);

  useEffect(() => {
    try {
      const tourCompleted = localStorage.getItem(TOUR_COMPLETED_KEY);
      if (tourCompleted !== 'true') {
        // Delay the start of the tour to allow the UI to render
        setTimeout(() => setRun(true), 1000);
      }
    } catch (error) {
      console.error('Could not access localStorage:', error);
      // If localStorage is not available, don't run the tour.
      setRun(false);
    }
  }, []);

  const setTourCompleted = (isCompleted: boolean) => {
    try {
      localStorage.setItem(TOUR_COMPLETED_KEY, String(isCompleted));
    } catch (error) {
       console.error('Could not access localStorage:', error);
    }
  };

  return { run, setRun, setTourCompleted };
};
