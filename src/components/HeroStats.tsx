import { products } from '@/data/products';

const stats = [
  {
    value: products.length,
    label: 'Catalogue listings',
    icon: <svg viewBox="0 0 50 52">
      <defs>
        <linearGradient id="vial-glass">
          <stop stopColor="#383341"/><stop offset=".18" stopColor="#ede8f5"/>
          <stop offset=".34" stopColor="#625c6b"/><stop offset=".75" stopColor="#19151f"/>
          <stop offset="1" stopColor="#9991a3"/>
        </linearGradient>
      </defs>
      <path d="M35 6h10v7q5 2 5 7v26q0 5-5 5H35q-5 0-5-5V20q0-5 5-7Z" fill="url(#vial-glass)"/>
      <rect x="33" y="1" width="14" height="6" rx="2" fill="#4d59d0"/>
      <path d="M36 2v4" stroke="#9096ff" strokeWidth="2"/>
      <rect x="33" y="17" width="15" height="31" rx="2" fill="#201b29"/>
      <path d="M34 43h13v5H34z" fill="#e2dce9"/>
      <path d="M37 24l2 2 2-3 1 3 2-2-1 5h-5Z" fill="#caacf4"/>
      <path d="M34 33h13m-12 3h8" stroke="#b392da"/>
    </svg>,
  },
  {
    value: new Set(products.flatMap(product => product.sizes)).size,
    label: 'Distinct sizes',
    icon: <svg viewBox="0 0 50 50">
      <defs><pattern id="size-dots" width="5" height="5" patternUnits="userSpaceOnUse">
        <circle cx="2.5" cy="2.5" r="1" fill="#c5bcd0"/>
      </pattern></defs>
      <rect x="5" y="5" width="45" height="45" fill="url(#size-dots)"/>
    </svg>,
  },
  {
    value: '21+',
    label: 'Age requirement',
    icon: <svg viewBox="0 0 50 50" fill="none" stroke="currentColor">
      <circle cx="25" cy="25" r="22" strokeWidth="4" strokeDasharray=".7 1.604" opacity=".72"/>
      <circle cx="25" cy="25" r="20" strokeWidth="6" strokeDasharray="1 30.416"/>
      <path d="M25 25V7"/><circle cx="25" cy="25" r="1.5" fill="currentColor"/>
    </svg>,
  },
  {
    value: 'COA',
    label: 'Batch records',
    icon: <svg viewBox="0 0 50 52">
      <g transform="rotate(3 30 26)">
        <rect x="11" y="3" width="37" height="46" rx="1" fill="#ded9e9"/>
        <path d="M13 5h33v42H13z" stroke="#91879d" fill="none"/>
        <path d="M25 9l3 2 2-3 2 3 3-2-2 6h-6Z" fill="#62408c"/>
        <path d="M17 21h25m-25 4h23m-23 5h17" stroke="#443a54"/>
        <path d="M17 41q4-10 3-2t4-1q0 4 5 0" stroke="#5942bf" fill="none"/>
        <circle cx="39" cy="39" r="5" fill="#ad8bd1" stroke="#775292"/>
        <circle cx="39" cy="39" r="2.5" fill="#724693"/>
      </g>
    </svg>,
  },
];

export default function HeroStats() {
  return (
    <div className="hero-stats">
      {stats.map(({ value, label, icon }) => (
        <div key={label}>
          <strong>{value}</strong>
          <span aria-hidden="true">{icon}</span>
          <small>{label}</small>
        </div>
      ))}
      <style>{`
.hero-stats{position:relative;display:grid;grid-template-columns:repeat(4,1fr);max-width:760px;padding:17px 0;border:1px solid #41374e;background:linear-gradient(105deg,#14101d,#0e0b13);color:#ebe8f0}
.hero-stats:before,.hero-stats:after{content:'';position:absolute;width:13px;height:13px;border:solid #c7afd9}.hero-stats:before{top:-1px;left:-1px;border-width:1px 0 0 1px}.hero-stats:after{bottom:-1px;right:-1px;border-width:0 1px 1px 0}
.hero-stats>div{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 0;padding:0 clamp(12px,2.6cqi,20px)}
.hero-stats>div:first-child{background:radial-gradient(ellipse at 50% 0%,#d6b5ff29,transparent 76%);margin-block:-14px;padding-block:14px}
.hero-stats>div+div:before{content:'';position:absolute;inset:0 auto 0 0;width:1px;background:linear-gradient(transparent,#534459,transparent)}
.hero-stats strong{font:400 clamp(26px,4.8cqi,36px)/1 var(--font-body);letter-spacing:-.035em}.hero-stats svg{display:block;width:clamp(34px,6.6cqi,50px);height:52px}.hero-stats small{grid-column:1/-1;color:#aea6bb;font-size:14px;line-height:16px}
`}</style>
    </div>
  );
}
