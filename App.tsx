import React, { useState, useEffect, useRef } from 'react';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [lines, setLines] = useState<string[]>([]);
  const [phase, setPhase] = useState<number>(0); 
  const [percent, setPercent] = useState<number>(50);
  const [speed, setSpeed] = useState<number>(250); 
  const scrollRef = useRef<HTMLDivElement>(null);

  // ১. হাই-স্পিড কোডিং ফেজ (৭০ সেকেন্ড)
  useEffect(() => {
    if (!isStarted || phase !== 0) return;
    const commands = ["BYPASSING_FIREWALL...", "ACCESS_ROOT_DIRECTORY", "EXTRACTING_DB_FILES...", "INJECTING_PAYLOAD...", "ENCRYPTING_SYSTEM...", "MOUNTING_BACKDOOR..."];
    
    const speedInterval = setInterval(() => {
      setSpeed((prev) => (prev > 15 ? prev - 12 : 10));
    }, 1200);

    const codingInterval = setInterval(() => {
      setLines((prev) => [...prev.slice(-60), `> ${commands[Math.floor(Math.random() * commands.length)]}`]);
    }, speed);

    const timer = setTimeout(() => setPhase(1), 70000); 
    return () => { clearInterval(speedInterval); clearInterval(codingInterval); clearTimeout(timer); };
  }, [isStarted, phase, speed]);

  // ২. গ্লিচ এবং ডাটা ট্রান্সফার লজিক
  useEffect(() => {
    if (phase === 1) {
      const loadInterval = setInterval(() => setPercent((prev) => (prev < 100 ? prev + 1 : 100)), 100);
      const toDeadly = setTimeout(() => { clearInterval(loadInterval); setPhase(2); }, 10000);
      return () => { clearInterval(loadInterval); clearTimeout(toDeadly); };
    } else if (phase === 2) {
      setTimeout(() => setPhase(3), 7000);
    }
  }, [phase]);

  // অটো স্ক্রল
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  const initiatePrank = () => {
    const elem = document.documentElement as any;
    if (elem.requestFullscreen) elem.requestFullscreen().catch(() => {});
    setIsStarted(true);
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => window.history.pushState(null, "", window.location.href);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: '#000', color: '#0f0', fontFamily: 'monospace', position: 'relative', overflow: 'hidden', margin: 0, padding: 0 }}>
      
      {/* ইনলাইন সিএসএস এনিমেশন */}
      <style>{`
        @keyframes lightShake {
          0% { transform: translate(1px, 1px); }
          50% { transform: translate(-1px, -1px); }
          100% { transform: translate(1px, -1px); }
        }
        @keyframes deadlyShake {
          0% { transform: translate(15px, 15px) scale(1.1); filter: invert(0); }
          25% { transform: translate(-20px, -15px) scale(0.9); filter: hue-rotate(90deg); }
          50% { transform: translate(25px, 20px) rotate(2deg); filter: invert(1); }
          75% { transform: translate(-15px, 25px) scale(1.2); filter: sepia(1); }
          100% { transform: translate(15px, 15px); }
        }
        .blink { animation: blinker 0.3s linear infinite; }
        @keyframes blinker { 50% { opacity: 0; } }
      `}</style>

      {!isStarted ? (
        <div style={{ display: 'flex', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
          <button onClick={initiatePrank} style={{ padding: '25px 50px', fontSize: '22px', background: 'none', color: '#0f0', border: '2px solid #0f0', cursor: 'pointer', boxShadow: '0 0 20px #0f0', fontWeight: 'bold' }}>
            START SURPRISE 🎁
          </button>
        </div>
      ) : (
        <div style={{ height: '100%', padding: '20px', boxSizing: 'border-box' }}>
          
          {/* Background Coding */}
          <div ref={scrollRef} style={{ height: '100%', overflow: 'hidden', opacity: phase > 0 ? 0.1 : 1 }}>
            {lines.map((line, i) => <div key={i} style={{ marginBottom: '5px', fontSize: '13px' }}>{line}</div>)}
          </div>

          {/* Phase 1: Your Device Hacked */}
          {phase === 1 && (
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.85)', animation: 'lightShake 0.1s infinite', zIndex: 100 }}>
              <h1 style={{ color: 'red', fontSize: '2.5rem', textAlign: 'center' }}>YOUR DEVICE HACKED! ⚠️</h1>
              <div style={{ marginTop: '30px', color: '#fff', textAlign: 'center', width: '85%' }}>
                <p style={{ fontSize: '1.4rem', color: '#0f0' }}>Transferring Data: {percent}%</p>
                <div style={{ width: '100%', height: '12px', border: '1px solid #0f0', background: '#111' }}>
                  <div style={{ width: `${percent}%`, height: '100%', background: '#0f0', boxShadow: '0 0 10px #0f0' }}></div>
                </div>
              </div>
            </div>
          )}

          {/* Phase 2: Deadly Shake (১০০% হওয়ার পর) */}
          {phase === 2 && (
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: '#fff', zIndex: 200, animation: 'deadlyShake 0.05s infinite', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
              <h1 style={{ color: '#000', fontSize: '3.5rem', fontWeight: '900', textAlign: 'center' }}>FATAL CRITICAL ERROR</h1>
              <h2 style={{ color: 'red' }} className="blink">WIPING SYSTEM FILES...</h2>
            </div>
          )}

          {/* Phase 3: Jaber's Info Reveal */}
          {phase === 3 && (
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', backgroundColor: '#000', zIndex: 300, color: '#fff' }}>
              <img 
                src="https://scontent.fdac24-1.fna.fbcdn.net/v/t39.30808-6/615476117_889453196997209_2179124140415602125_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=53a332&oh=00_Af1H555prr2njV912BwhV-vrxzoKjAXPNVZMt7FyZclvbw&oe=69D7E497" 
                alt="Jaber" 
                style={{ width: '150px', height: '150px', borderRadius: '50%', border: '4px solid #0f0', marginBottom: '20px', objectFit: 'cover', boxShadow: '0 0 25px #0f0' }} 
              />
              <h1 style={{ color: '#0f0' }}>একটু মজা নিলাম ভাই! 😂</h1>
              <div style={{ padding: '20px', border: '1px solid #0f0', borderRadius: '15px', background: '#080808' }}>
                <h3 style={{ color: '#0f0', margin: '0' }}>Developed By: Jaber Bin Razzak</h3>
                <p style={{ color: '#aaa' }}>facebook.com/jaber.math.care</p>
              </div>
              <button onClick={() => window.location.reload()} style={{ marginTop: '30px', padding: '12px 30px', background: '#0f0', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>Exit Now</button>
            </div>
          )}

        </div>
      )}

      {/* Invisible Shield (টোটাল লক) */}
      {isStarted && phase < 3 && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 999999, backgroundColor: 'transparent', pointerEvents: 'all' }} />
      )}
    </div>
  );
};

export default App;