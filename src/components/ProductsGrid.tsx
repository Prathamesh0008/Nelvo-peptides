'use client';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
export default function ProductsGrid() {
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState('All');
  const visible = useMemo(() => products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()) && (filter === 'All' || product.name.toLowerCase().includes(filter.toLowerCase()))), [query, filter]);
  return <><div className="catalogue-controls"><label className="search-box"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search research listings" aria-label="Search listings"/></label><div className="filter-row">{['All','BPC','TB','GHK','Retatrutide'].map((item) => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="product-grid">{visible.map((product) => <ProductCard key={product.id} product={product}/>)}</div>{visible.length === 0 && <p className="empty-state">No listings match your search.</p>}
<style jsx>{`
.catalogue-controls{display:flex;justify-content:space-between;gap:20px;align-items:center;margin-bottom:24px}.search-box{display:flex;gap:10px;align-items:center;border:1px solid var(--line);background:#101625;border-radius:8px;padding:0 12px;min-width:275px;color:#8caedc}.search-box input{border:0;background:none;color:white;outline:0;padding:11px 0;width:100%;font-size:12px}
.filter-row{display:flex;gap:7px;flex-wrap:wrap}.filter-chip{border:1px solid rgba(160,184,235,.17);background:transparent;border-radius:30px;padding:7px 13px;color:#aab4c8;font-size:10px;cursor:pointer}.filter-chip.active{color:#e7f2ff;border-color:#639cff;background:rgba(69,128,255,.15)}.empty-state{color:#94a0b5;font-size:12px;text-align:center;padding:30px}
@media(max-width:620px){.catalogue-controls{display:block}.search-box{min-width:0;margin-bottom:12px}.filter-row{gap:5px}.filter-chip{padding:6px 10px}}
`}</style></>;
}
