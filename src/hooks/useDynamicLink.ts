// src/hooks/useDynamicLink.ts
import { useEffect, useState } from 'react';
import { getLink } from '../services/linkService'; // Adjust path as needed

export const useDynamicLink = (type: string, userId?: string) => {
  const [link, setLink] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!type) {
      setLink(null);
      setError("Link type is required.");
      setLoading(false);
      return;
    }

    const fetchLink = async () => {
      try {
        setLoading(true);
        setError(null);
        // Assuming getLink in linkService handles the userId if provided and relevant
        const dynamicLink = await getLink(type, userId);

        if (dynamicLink) {
          setLink(dynamicLink);
        } else {
          // Handle cases where getLink returns null or undefined
          setError(`No dynamic link found for type: ${type}`);
          setLink(null);
        }
      } catch (err: any) {
        console.error(`Error fetching dynamic link for type ${type}:`, err);
        setError(`Failed to load dynamic link: ${err.message}`);
        setLink(null);
      } finally {
        setLoading(false);
      }
    };

    fetchLink();

  }, [type, userId]); // Dependency array includes type and userId

  return { link, loading, error };
};