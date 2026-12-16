"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toman } from "@/lib/products";
import { CartItem, cartCount, readCart, writeCart } from "@/lib/cart";

type StoreProduct = { id: number; slug: string; name: string; subtitle: string; price: number; category: string; image: string; badge?: string; stock: number };
const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");

export default function Home() {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [catalogReady, setCatalogReady] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    const refreshCart = () => setCartItems(readCart());
    window.addEventListener("lumiere-cart-updated", refreshCart);
    window.requestAnimationFrame(refreshCart);
    fetch(`${apiBase()}/api/v1/products/`)
      .then(async response => {
        if (!response.ok) throw new Error("catalog unavailable");
        const data = await response.json();
        const rows = Array.isArray(data) ? data : data.results;
        if (!Array.isArray(rows)) throw new Error("invalid catalog response");
        setProducts(rows.map((item: {id:number;slug:string;name:string;subtitle:string;price:number;category:string;image_url:string;stock:number}) => ({
          id: item.id, slug: item.slug, name: item.name, subtitle: item.subtitle, price: item.price,
          category: item.category, image: item.image_url, stock: item.stock,
        })));
        setCatalogReady(true);
        setCatalogError("");
      })
      .catch(() => {
        setProducts([]);
        setCatalogReady(false);
        setCatalogError("دریافت محصولات از سرور ناموفق بود. لطفاً اتصال بک‌اند را بررسی کنید.");
      });
    return () => window.removeEventListener("lumiere-cart-updated", refreshCart);
  }, []);

  const categories = Array.from(new Set(products.map(product => product.category).filter(Boolean)));
  const filteredProducts = products.filter(product => (categoryFilter === "all" || product.category === categoryFilter) && (product.name + " " + product.subtitle).toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase())).sort((a,b) => sortOrder === "low" ? a.price-b.price : sortOrder === "high" ? b.price-a.price : 0);

  function addToCart(product: StoreProduct) {
    if (!catalogReady) {
      setNotice("اتصال به فهرست محصولات برقرار نیست.");
      return;
    }
    const current = readCart();
    const existing = current.find(item => item.productId === product.id);
    if (existing && existing.quantity >= product.stock) {
      setNotice("تعداد انتخابی از موجودی محصول بیشتر است.");
      return;
    }
    const next = existing
      ? current.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { productId: product.id, name: product.name, subtitle: product.subtitle, price: product.price, image: product.image, quantity: 1, stock: product.stock }];
    writeCart(next);
    setCartItems(next);
    setNotice("محصول به سبد خرید اضافه شد.");
  }

  return <main>
<div className="announcement">ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان</div>
<header className="header"><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><nav><a href="#products">محصولات</a><a href="#philosophy">فلسفه ما</a><a href="#routine">روتین پوستی</a></nav><div className="header-actions"><a className="account-link" href="/login">ورود</a><a className="account-link" href="/register">ثبت‌نام</a><a className="bag" href="/cart">سبد خرید <span>{new Intl.NumberFormat("fa-IR").format(cartCount(cartItems))}</span></a></div></header>
<section className="hero"><div className="hero-copy"><p className="eyebrow">THE ART OF SKINCARE</p><h1>زیبایی، در <em>تعادل</em> است.</h1><p className="hero-description">مراقبتی آگاهانه، فرمول‌هایی سنجیده و لحظاتی آرام برای پوست شما.</p><a className="primary-button" href="#products">کشف مجموعه <span>←</span></a></div><div className="hero-art" role="img" aria-label="چیدمان مینیمال محصولات مراقبت پوست"><div className="art-glow"/><div className="bottle bottle-one"><small>LUMIÈRE</small><b>SKIN</b></div><div className="bottle bottle-two"><small>PURE</small><b>CARE</b></div><div className="art-caption">LESS, BUT BETTER.</div></div></section>
<section className="intro" id="philosophy"><p className="eyebrow">A THOUGHTFUL RITUAL</p><h2>مراقبت از پوست،<br/><em>مراقبت از خود</em> است.</h2><p>زیبایی را در سادگی جست‌وجو می‌کنیم؛ با انتخاب محصولاتی هدفمند برای نیاز واقعی پوست.</p></section>
<section className="products-section" id="products"><div className="section-heading"><div><p className="eyebrow">THE EDIT</p><h2>منتخب‌های <em>ما</em></h2></div><span>{new Intl.NumberFormat("fa-IR").format(products.length)} محصول</span></div>{notice && <p className="auth-message success" role="status">{notice}</p>}<div className="catalog-controls"><input aria-label="جست‌وجوی محصولات" placeholder="جست‌وجوی محصول..." value={searchTerm} onChange={event=>setSearchTerm(event.target.value)}/><select aria-label="دسته‌بندی" value={categoryFilter} onChange={event=>setCategoryFilter(event.target.value)}><option value="all">همه دسته‌ها</option>{categories.map(category=><option key={category} value={category}>{category}</option>)}</select><select aria-label="مرتب‌سازی" value={sortOrder} onChange={event=>setSortOrder(event.target.value)}><option value="default">مرتب‌سازی پیش‌فرض</option><option value="low">ارزان‌ترین</option><option value="high">گران‌ترین</option></select></div>{catalogError ? <p className="auth-message" role="alert">{catalogError}</p> : !catalogReady ? <p className="auth-note">در حال دریافت محصولات از فروشگاه...</p> : filteredProducts.length === 0 ? <p className="auth-note">هنوز محصولی برای نمایش وجود ندارد. محصولات را از پنل مدیریت اضافه و فعال کنید.</p> : <div className="product-grid">{filteredProducts.map(p=><article className="product-card" key={p.id}><div className="product-image">{p.image ? <Image src={p.image} alt={p.name} width={900} height={900} unoptimized/> : <div className="auth-note">تصویر محصول ثبت نشده است</div>}{p.badge&&<span className="product-badge">{p.badge}</span>}<button aria-label={"افزودن "+p.name+" به سبد"} className="add-button" onClick={()=>addToCart(p)} disabled={p.stock <= 0}>+</button></div><p className="product-category">{p.category}</p><h3><Link href={"/products/"+p.slug}>{p.name}</Link></h3><p className="product-subtitle">{p.subtitle}</p><strong>{toman(p.price)}</strong><small className="stock-label">{p.stock > 0 ? `موجودی: ${new Intl.NumberFormat("fa-IR").format(p.stock)}` : "ناموجود"}</small></article>)}</div>}</section>
<section className="routine" id="routine"><p className="eyebrow">YOUR SKIN, YOUR STORY</p><h2>روتین مناسب پوستت را<br/><em>پیدا کن.</em></h2><p>شناخت نوع پوست، اولین قدم برای انتخابی هوشمندانه است.</p><a className="outline-button" href="/skin-quiz">شروع راهنمای انتخاب روتین</a></section>
<footer><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><p>زیبایی در سادگی، مراقبت در آگاهی.</p><small>© 2026 LUMIÈRE SKIN — پروژه نمایشی و نمونه‌کار</small></footer></main>;
}
