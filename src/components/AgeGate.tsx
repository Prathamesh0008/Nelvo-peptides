'use client';

import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function AgeGate() {
  const [open, setOpen] = useState(false);
  const [declined, setDeclined] = useState(false);
  useEffect(() => { setOpen(localStorage.getItem('sp-age-confirmed') !== 'yes'); }, []);
  function confirmAge() { localStorage.setItem('sp-age-confirmed', 'yes'); setOpen(false); }
  if (!open) return null;
  return <div className="gate-backdrop" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <section className="gate-card">
      <div className="gate-icon"><ShieldCheck size={25} /></div>
      <p className="eyebrow">Research use only · Not for medicinal use</p>
      <h2 id="gate-title">Are you 21 or older?</h2>
      <p>Nelvo Peptides listings are intended exclusively for laboratory research. They are not for human or animal consumption.</p>
      {declined ? <div className="form-success">You cannot continue to this research catalogue.</div> : <div className="gate-actions"><button className="button button-primary" onClick={confirmAge}>Yes, I’m 21 or older</button><button className="button button-quiet" onClick={() => setDeclined(true)}>No, exit</button></div>}
      <small>By continuing, you confirm your age and agree to the <a href="/terms">Terms</a>, <a href="/disclaimer">Disclaimer</a> and <a href="/research-use">Research use policy</a>.</small>
    </section>
  <style jsx>{`
.gate-backdrop{position:fixed;inset:0;z-index:100;background:rgba(4,7,14,.82);backdrop-filter:blur(11px);display:grid;place-items:center;padding:20px}
.gate-card{width:min(100%,475px);padding:34px;border:1px solid rgba(149,188,255,.25);border-radius:13px;background:radial-gradient(ellipse at 50% 0,rgba(58,99,197,.16),transparent 52%),#101625;box-shadow:0 24px 100px rgba(0,0,0,.5);text-align:center}
.gate-icon{width:50px;height:50px;margin:0 auto 18px;display:grid;place-items:center;border:1px solid rgba(133,181,255,.29);color:#a5ccff;border-radius:50%;background:rgba(74,125,240,.12)}
.gate-card .eyebrow{font-size:9px}.gate-card h2{font:500 25px var(--font-head);margin:9px 0}.gate-card>p:not(.eyebrow){font-size:12px;color:#9ba6ba}.gate-actions{display:flex;gap:9px;justify-content:center;margin:20px 0}.gate-card small{font-size:9px;color:#7c8aa1}.gate-card small a{color:#a8ccff;text-decoration:underline}
.gate-card .form-success{display:flex;align-items:center;gap:8px;color:#9fe0c4;font-size:11px;margin:0;justify-content:center}
.button{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:12px 18px;border-radius:8px;border:1px solid transparent;cursor:pointer;font-size:13px;font-weight:600}.button-primary{background:linear-gradient(100deg,#f4f7ff,#e8efff);color:#10182a}.button-quiet{background:rgba(255,255,255,.055);border-color:rgba(255,255,255,.1);color:#e9edfa}
@media(max-width:620px){.gate-card{padding:27px 19px}.gate-actions{flex-direction:column}.gate-actions .button{width:100%}}
`}</style></div>;
}
