import { useState, useEffect } from "react";
import { generateAttendance } from "../utils/attendanceUtils";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;

        const enriched = data.map((user) => ({
          id: user.id,
          name: user.name,
          username: user.username,
          email: user.email,
          city: user.address?.city ?? "Unknown",
          company: user.company?.name ?? "N/A",
          phone: user.phone,
          attendance: generateAttendance(user.id),
        }));

        setStudents(enriched);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { students, loading, error };
}
