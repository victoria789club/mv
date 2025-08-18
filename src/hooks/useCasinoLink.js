import { useEffect, useState } from "react";
import { getDocumentById } from "../services/db";

export function useCasinoLink(userId) {
  const [casinoLink, setCasinoLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLink() {
      try {
        setLoading(true);
        const userData = await getDocumentById("users", userId);
        setCasinoLink(userData?.casinoLink || null);
      } catch (err) {
        setError("ไม่สามารถโหลดลิงก์คาสิโนได้");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (userId) fetchLink();
  }, [userId]); // ✅ ควรมี userId ใน dependency

  return { casinoLink, loading, error };
}

export default useCasinoLink;
