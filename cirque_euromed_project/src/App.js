import { useState, useEffect } from "react";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const targetDate = new Date("2025-11-15T10:00:00").getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setIsOpen(true);
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "80px", fontFamily: "serif", background: "#0d1b4d", color: "white", minHeight: "100vh" }}>
      {!isOpen ? (
        <>
          <h1 style={{ fontSize: "38px", color: "#ffdd55" }}>🎭 Le Cirque d’Euromed ouvre ses portes 🎪</h1>
          <h2 style={{ marginTop: "40px" }}>Ouverture dans :</h2>
          <h2 style={{ fontSize: "34px", marginTop: "10px" }}>
            {timeLeft.days}j {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </h2>
          <p style={{ marginTop: "40px", color: "#ffe89a" }}>Le chapiteau est encore fermé... Revenez samedi matin 🤫</p>
        </>
      ) : (
        <>
          <h1 style={{ fontSize: "44px", color: "#ffdd55" }}>🎪 Le Cirque d’Euromed est ouvert !</h1>
          <ul style={{ marginTop: "40px", fontSize: "22px", listStyle: "none", padding: 0 }}>
            <li>🗓 Programme du week-end</li>
            <li>🏆 Scores en direct</li>
            <li>🎬 Coulisses & interviews</li>
            <li>🎭 Mur social #CirqueEuromed</li>
            <li>🎶 Playlist officielle</li>
          </ul>
        </>
      )}
    </div>
  );
}