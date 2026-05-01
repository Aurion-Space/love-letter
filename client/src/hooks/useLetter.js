import { useState, useCallback } from 'react';
import { createLetter, getLetter } from '../utils/api';

/**
 * Custom hook for letter operations
 */
export function useLetter() {
  const [letter, setLetter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Create a new love letter
   */
  const submitLetter = useCallback(async (letterData) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await createLetter(letterData);
      setLetter(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch a letter by ID
   */
  const fetchLetter = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getLetter(id);
      setLetter(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Clear current letter state
   */
  const clearLetter = useCallback(() => {
    setLetter(null);
    setError(null);
  }, []);

  return {
    letter,
    loading,
    error,
    submitLetter,
    fetchLetter,
    clearLetter,
  };
}

export default useLetter;