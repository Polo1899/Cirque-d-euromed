'use client'
import { useEffect, useState } from 'react'
import './globals.css'

export default function Page(){
  const target = new Date('2026-04-03T20:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({});
  const [open, setOpen] = useState(false);

  useEffect(()=> {
    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) { setOpen(true); setTimeLeft({d:0,h:0,m:0,s:0}); return; }
      const d = Math.floor(diff / (1000*60*60*24));
      const h = Math.floor((diff / (1000*60*60)) % 24);
      const m = Math.floor((diff / (1000*60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTimeLeft({d,h,m,s});
    };
    tick();
    const id = setInterval(tick,1000);
    return ()=> clearInterval(id);
  },[]);

  return (
    <main className="page">
      <div className={"curtain "+(open? 'open':'closed')}>
        <div className="panel left"></div>
        <div className="panel right"></div>
      </div>

      <header className="center">
        <h1>Le Cirque d'Euromed ouvre ses portes</h1>
        <p className="sub">Vendredi 3 avril 2026 — Palais du Pharo</p>

        {!open ? (
          <div className="countdown">
            <div className="box">{String(timeLeft.d ?? '--').padStart(2,'0')}<span>jours</span></div>
            <div className="box">{String(timeLeft.h ?? '--').padStart(2,'0')}<span>heures</span></div>
            <div className="box">{String(timeLeft.m ?? '--').padStart(2,'0')}<span>minutes</span></div>
            <div className="box">{String(timeLeft.s ?? '--').padStart(2,'0')}<span>secondes</span></div>
          </div>
        ): (
          <div className="openMessage">
            <h2>🎪 Le chapiteau est ouvert !</h2>
            <p>Explorez le programme, les scores et les coulisses tout le week-end.</p>
          </div>
        )}

        <p className="hint">Scannez le QR à tout moment pendant le week-end pour suivre les mises à jour.</p>
      </header>

      <section className={"hub "+(open? 'visible':'hidden')}>
        <div className="col">
          <h3>Programme</h3>
          <ul>
            <li>10:00 — Village d'animations</li>
            <li>14:00 — Matchs / Finales</li>
            <li>20:00 — Cérémonie d'ouverture: Le Cirque d'Euromed</li>
          </ul>
        </div>
        <div className="col">
          <h3>Scores en direct</h3>
          <div className="scores">
            <div className="score"><span>Euromed A</span><strong>21</strong></div>
            <div className="score"><span>Rouen</span><strong>14</strong></div>
            <div className="score"><span>Montpellier</span><strong>7</strong></div>
          </div>
        </div>
        <div className="col">
          <h3>Coulisses</h3>
          <div className="media">Vidéo backstage · Interview express · Teaser</div>
        </div>
      </section>

    </main>
  )
}
