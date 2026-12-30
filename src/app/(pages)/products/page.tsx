import type { Metadata } from 'next';
import ProductsGrid from '@/components/ProductsGrid';

export const metadata: Metadata = { title: 'Products' };

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero products-hero">
        <span className="eyebrow">Catalogue</span>
        <h1>
          Research listings
          <br />
          <em>with clear details.</em>
        </h1>
        <p>
          Browse the demo catalogue. Product information and sizes shown here
          are sample content and must be verified before publication.
        </p>
        <div className="page-hero-line" />
      </section>
      <section className="section-shell products-page">
        <ProductsGrid />
        <p className="disclaimer-inline">
          All listings are for laboratory research only. Not for human or
          animal consumption.
        </p>
      </section>
      <style>{`
.page-hero{position:relative;overflow:hidden;min-height:300px;padding:76px max(calc((100vw - 1134px)/2),28px) 58px;border-bottom:1px solid var(--line);background:linear-gradient(100deg,rgba(9,11,20,.94) 0%,rgba(11,16,32,.78) 48%,rgba(11,16,32,.25) 100%),url('/1.jpg') center/cover no-repeat}
.page-hero:after{content:'';position:absolute;right:10%;top:0;width:240px;height:240px;border-radius:50%;border:1px solid rgba(144,184,255,.08);box-shadow:0 0 0 30px rgba(144,184,255,.025),0 0 0 60px rgba(144,184,255,.02);pointer-events:none}
.page-hero .eyebrow,.page-hero h1,.page-hero p{position:relative;z-index:1}.eyebrow{color:#81bfff;font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}.page-hero h1{font:500 clamp(42px,6vw,66px)/1.05 var(--font-head);letter-spacing:-.065em;margin:13px 0}.page-hero h1 em{font-style:normal;color:transparent;background:linear-gradient(95deg,#fff 5%,#8bcaff 54%,#ba9dff);background-clip:text;-webkit-background-clip:text}.products-hero p{max-width:570px;color:#fff;font-size:13px}.page-hero-line{position:absolute;bottom:0;left:max(calc((100vw - 1134px)/2),28px);height:1px;width:110px;background:linear-gradient(90deg,#61aaff,#9878ff)}
.section-shell{max-width:1190px;margin:0 auto;padding:88px 28px}.products-page{padding-top:50px}.products-page .disclaimer-inline{color:#fff;font-size:10px;margin-top:25px}
.products-hero h1,
.section-shell.products-page :is(.filter-chip, .empty-state, .visual-stamp, .product-info h3, .product-info p, .product-kicker, .size-label, .product-info select, .card-footnote) {
  color: #fff;
}
.products-page .search-box input::placeholder {
  color: #fff;
  opacity: 1;
}
@media(max-width:620px){.page-hero{min-height:250px;padding:56px 20px 43px;background-position:70% center}.page-hero h1{font-size:45px}.page-hero p{font-size:11px}.page-hero-line{left:20px}.section-shell{padding:53px 17px}.products-page{padding-top:36px}}
`}</style>
    </>
  );
}