import Link from 'next/link';
import { ArrowDown, ArrowRight, BadgeCheck, Box, ClipboardCheck, FlaskConical, PackageCheck, ShieldCheck, Sparkles, CircleCheck, Microscope  } from 'lucide-react';
import HeroStats from '@/components/HeroStats';
import Reveal from '@/components/Reveal';
import MoleculeArt from '@/components/MoleculeArt';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() { return <div className="home-page">
  <section className="hero-section"><div className="hero-grid"><div className="hero-copy"><div className="eyebrow-frame"><span>India’s research supply partner</span></div><h1>Nelvo<br/><em>Peptides</em></h1><h2>Research supply, with clarity.</h2><p className="hero-italic">Where research demands excellence.</p><p className="hero-description">A considered catalogue for qualified laboratory research. Explore clear product information, documented quality processes, and straightforward support.</p><div className="hero-buttons"><Link className="button button-primary" href="/products">Browse the catalogue</Link><Link className="button button-glass" href="/quality">Our quality protocol</Link></div><HeroStats/></div><MoleculeArt/></div><a className="scroll-cue" href="#standard"><ArrowDown size={17}/> Explore our standard</a></section>
  <section className="trust-strip"><div><ShieldCheck/><span>Research-use-only information</span></div><div><ClipboardCheck/><span>Clear documentation approach</span></div><div><PackageCheck/><span>Shipping information in one place</span></div><div><BadgeCheck/><span>Age confirmation required</span></div></section>
  <section className="section-shell" id="standard"><Reveal><div className="section-heading"><div><span className="eyebrow">A more thoughtful standard</span><h2>Confidence begins<br/>with <em>transparency.</em></h2></div><p>Research supply should be straightforward to evaluate. We focus on clear records, careful handling information, and responsive support at every step.</p></div></Reveal><div className="feature-grid">{[{icon:Microscope ,title:'Quality information',copy:'Find the quality approach and documentation information associated with each research listing.'},{icon:CircleCheck ,title:'Traceable records',copy:'A clear batch record is an important part of responsible laboratory research supply.'},{icon:Box,title:'Straightforward support',copy:'Get help with catalogue questions, order updates, and general shipping information.'}].map((item,i)=><Reveal key={item.title} delay={i*.1}><article className="feature-card"><span className="feature-icon"><item.icon size={22}/></span><span className="feature-number">0{i+1}</span><h3>{item.title}</h3><p>{item.copy}</p><Link href={i===0?'/quality':'/contact'}>Learn more <ArrowRight size={14}/></Link></article></Reveal>)}</div></section>
  <section className="catalogue-preview"><div className="section-shell"><div className="section-heading"><div><span className="eyebrow">Browse the catalogue</span><h2>Research listings<br/><em>at a glance.</em></h2></div><Link className="text-link" href="/products">View all listings <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,3).map((product)=><ProductCard key={product.id} product={product}/>)}</div></div></section>
  <section className="quality-banner"><div className="quality-banner-art"><Sparkles size={34}/><span>Nelvo<br/>STANDARD</span></div><div><span className="eyebrow">The Nelvo standard</span><h2>Clear information.<br/><em>Carefully presented.</em></h2><p>Review our research-use policy, quality information, and the details you should know before browsing the catalogue.</p><Link className="button button-primary" href="/quality">Explore quality protocol <ArrowRight size={16}/></Link></div></section>
  <section className="research-notice"><div className="notice-symbol">!</div><div><h2>Laboratory research only</h2><p>All catalogue listings are intended for qualified laboratory research and in-vitro research only. They are not for human or animal consumption, and are not offered as medicines or treatments.</p></div><Link href="/research-use">Read the research use policy <ArrowRight size={15}/></Link></section>
  <style>{`
    .home-page,
    .home-page :is(.hero-copy h2, .hero-copy p, .eyebrow-frame, .hero-buttons .button-glass,
      .hero-stats, .hero-stats small, .art-caption, .scroll-cue, .trust-strip div,
      .section-heading p, .feature-number, .feature-card p, .quality-banner p, .research-notice p), 
    .home-page .catalogue-preview :is(.visual-stamp, .product-kicker, .product-info p,
      .size-label, .product-info select, .card-footnote) {
      color: #fff;
    }
      <section
  style={{
    position: 'relative',
    width: '100%',
    minHeight: 'calc(100vh - 80px)', // adjust to your Header.tsx height
    overflow: 'hidden',
    backgroundColor: '#010308',
    display: 'flex',
    alignItems: 'center',
  }}
>
  {/* Full-width smoke + bokeh + right-pinned DNA video */}
<MoleculeArt
    videoSrc="/videos/dna-helix.mp4"
    playbackRate={1.0}
    smokeIntensity={1.0}
    dnaScale={1.18}
    
    videoZoomCrop={1.0}
  />
 
  {/* Your existing hero headline, buttons & <HeroStats /> sit above it */}
<div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
    {/* ...your existing hero content & <HeroStats />... */}
</div>
</section>
has context menu
  `}</style>
  </div>; }
