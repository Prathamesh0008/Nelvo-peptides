// src/components/ProductCard.tsx
'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Heart, Plus } from 'lucide-react';
import Link from 'next/link';
import { money } from '@/lib/checkout';
import type { Product } from '@/data/products';
import { addToCart, readWishlist, toggleWishlist } from '@/lib/store';
export default function ProductCard({ product }: { product: Product }) {
  const [error, setError] = useState('');
  const [size, setSize] = useState(product.sizes[0]); const [saved, setSaved] = useState(false); const [added, setAdded] = useState(false);
  function save() { setSaved(toggleWishlist(product.id).includes(product.id)); }
  function add() { setError(''); if (!addToCart(product, size)) { setError('Maximum quantity reached. Review your cart.'); return; } setAdded(true); window.setTimeout(() => setAdded(false), 1400); }
  useEffect(() => { setSaved(readWishlist().includes(product.id)); }, [product.id]);
  return <article className="product-card"><div className={`product-visual ${product.accent}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 620px) 92vw, (max-width: 850px) 46vw, 380px" className="product-image"/><button className={saved ? 'wish-button is-saved' : 'wish-button'} onClick={save} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button><span className="visual-stamp">RESEARCH<br/>COLLECTION</span></div><div className="product-info"><span className="product-kicker">{product.category}</span><h3><Link href={`/products#${product.id}`}>{product.name}<ArrowUpRight size={17}/></Link></h3><p>{product.note}</p><label className="size-label" htmlFor={`size-${product.id}`}>Research size</label><select id={`size-${product.id}`} value={size} onChange={(event) => setSize(event.target.value)}>{product.sizes.map((item) => <option key={item}>{item}</option>)}</select><p>Demo price &middot; {money(product.demoPrices[size])}</p>{error && <p role="alert">{error}</p>}<button className="button button-dark add-button" onClick={add}>{added ? <><Check size={16}/> Added to cart</> : <><Plus size={16}/> Add to cart</>}</button><span className="card-footnote">For laboratory research only</span></div>
<style jsx>{`
.product-card{overflow:hidden;border:1px solid rgba(164,188,245,.14);background:#101625;border-radius:11px;transition:transform .25s,border-color .25s}.product-card:hover{transform:translateY(-4px);border-color:rgba(99,165,255,.4)}
.product-visual,.product-visual.violet,.product-visual.cyan{height:205px;position:relative;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 82% 18%,#0f2a45,#060b17 60%)}
.product-visual :global(.product-image){position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 50%}
.product-visual:after{content:'';position:absolute;inset:auto 0 0 0;height:74px;background:linear-gradient(transparent,rgba(6,10,22,.78));z-index:1;pointer-events:none}
.wish-button{position:absolute;right:14px;top:14px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:rgba(7,11,20,.55);border:1px solid rgba(255,255,255,.14);z-index:3;color:#c7d2e9;cursor:pointer}.wish-button.is-saved{color:#a4c9ff}
.visual-stamp{position:absolute;bottom:13px;left:15px;z-index:2;color:rgba(220,233,255,.85);font-size:7px;letter-spacing:.18em;line-height:1.6;text-shadow:0 1px 6px rgba(0,0,0,.6)}
.product-info{padding:17px 17px 14px}.product-kicker,.size-label{font-size:9px;color:#8190aa;text-transform:uppercase;letter-spacing:.12em}.product-info h3{font:500 19px var(--font-head);margin:4px 0}.product-info h3 a{display:flex;align-items:center;justify-content:space-between}.product-info h3 :global(svg){color:#8fc6ff}.product-info>p{color:#8c96a9;font-size:10px;margin:0 0 13px}.size-label{display:block;margin-bottom:5px}.product-info select{width:100%;border:1px solid #29334a;background:#101829;color:#e4eaff;border-radius:6px;padding:9px 10px;outline:none}.product-info select:focus{border-color:#609cff}
.button{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:12px 18px;border-radius:8px;border:1px solid transparent;cursor:pointer;font-size:13px;font-weight:600}.button-dark{background:#14203a;border:1px solid #24365a;color:white}.add-button{width:100%;margin-top:11px;padding:10px}.card-footnote{display:block;text-align:center;color:#76839c;font-size:9px;margin-top:8px}
@media(max-width:620px){.product-visual{height:190px}}
`}</style></article>;
}
