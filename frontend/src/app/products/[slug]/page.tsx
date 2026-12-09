"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { CartItem, readCart, writeCart } from "@/lib/cart";
import { toman } from "@/lib/products";

type Product = { id:number; name:string; slug:string; subtitle:string; description:string; category:string; price:number; image_url:string; skin_types:string[]; ingredients:string; usage:string; stock:number };
const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");

export default function ProductDetailPage() {
  const params = useParams<{slug:string}>();
  const [product,setProduct] = useState<Product|null>(null);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [quantity,setQuantity] = useState(1);
  useEffect(() => {
    fetch(apiBase() + "/api/v1/products/" + encodeURIComponent(params.slug) + "/")
      .then(async response => { if(!response.ok) throw new Error("محصول پیدا نشد."); return response.json(); })
      .then(data => setProduct(data as Product))
      .catch(err => setError(err instanceof Error ? err.message : "دریافت محصول ناموفق بود."));
  },[params.slug]);

  function addToCart() {
    if(!product) return;
    const cart = readCart();
    const existing = cart.find(item=>item.productId===product.id);
    const currentQuantity = existing?.quantity || 0;
    if(currentQuantity+quantity>product.stock){setNotice("موجودی کافی نیست.");return;}
    const next:CartItem[] = existing
      ? cart.map(item=>item.productId===product.id?{...item,quantity:item.quantity+quantity}:item)
      : [...cart,{productId:product.id,name:product.name,subtitle:product.subtitle,price:product.price,image:product.image_url,quantity,stock:product.stock}];
    writeCart(next);
    setNotice("محصول به سبد خرید اضافه شد.");
  }

  if(error) return <main className="product-detail-page"><Link href="/">بازگشت به فروشگاه</Link><p>{error}</p></main>;
  if(!product) return <main className="product-detail-page"><p>در حال دریافت محصول...</p></main>;

  return <main className="product-detail-page">
    <header className="account-header"><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><Link href="/cart">سبد خرید</Link></header>
    <div className="product-detail"><div className="product-detail-image"><Image src={product.image_url} alt={product.name} width={1000} height={1000} unoptimized/></div>
      <section className="product-detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="product-detail-subtitle">{product.subtitle}</p><strong className="product-detail-price">{toman(product.price)}</strong>
        <p className="product-detail-description">{product.description}</p>
        <p className="detail-stock">{product.stock>0 ? "موجودی: " + new Intl.NumberFormat("fa-IR").format(product.stock) : "در حال حاضر ناموجود"}</p>
        {product.stock>0 && <div className="detail-buy"><div className="quantity-control"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))}>−</button><span>{new Intl.NumberFormat("fa-IR").format(quantity)}</span><button onClick={()=>setQuantity(q=>Math.min(product.stock,q+1))}>+</button></div><button className="primary-button" onClick={addToCart}>افزودن به سبد خرید</button></div>}
        {notice && <p className="auth-message success">{notice}</p>}
        {product.ingredients && <div className="detail-section"><h2>ترکیبات</h2><p>{product.ingredients}</p></div>}
        {product.usage && <div className="detail-section"><h2>روش استفاده</h2><p>{product.usage}</p></div>}
        {product.skin_types?.length>0 && <div className="detail-section"><h2>انواع پوست</h2><p>{product.skin_types.join("، ")}</p></div>}
        <small className="auth-note">اطلاعات و ادعاهای محصول در این نمونه‌کار صرفاً نمایشی هستند.</small>
      </section>
    </div>
  </main>;
}
