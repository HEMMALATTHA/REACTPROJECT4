import { useEffect } from "react";

export default function Reminder() {
  useEffect(() => {
    const id = setInterval(() => {
      alert("⏰ Time to move! Take a short walk or stretch.");
    }, 3600000); // every hour (3600 * 1000)

    return () => clearInterval(id);
  }, []);

  return null; // invisible component
}
