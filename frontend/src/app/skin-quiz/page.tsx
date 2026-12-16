"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type SkinProduct = { id:number; slug:string; name:string; subtitle:string; category:string; price:number; image_url:string; skin_types:string[] };
const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");

export default function SkinQuizPage() {
  const [skinType,setSkinType] = useState("normal");
  const [sensitive,setSensitive] = useState("no");
  const [submitted,setSubmitted] = useState(false);
  const [fullName,setFullName] = useState("");
  const [phone,setPhone] = useState("");
  const [concerns,setConcerns] = useState("");
  const [requestSent,setRequestSent] = useState(false);
  const [products,setProducts] = useState<SkinProduct[]>([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch(apiBase()+"/api/v1/products/");
      if(!response.ok) throw new Error("در حال حاضر دریافت محصولات ممکن نیست.");
      const data = await response.json();
      const rows = (Array.isArray(data)?data:data.results) as SkinProduct[];
      const matches = rows.filter(product => product.skin_types?.includes(skinType));
      setProducts(matches.length ? matches : rows.slice(0,3));
      setSubmitted(true);
    } catch(err) {
      setError(err instanceof Error?err.message:"خطا در دریافت پیشنهادها.");
    } finally { setLoading(false); }
  }

  return <main className="quiz-page">
    <header className="account-header"><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><Link href="/#products">بازگشت به فروشگاه</Link></header>
    <section className="quiz-panel">
      <p className="eyebrow">YOUR SKIN, YOUR STORY</p>
      <h1>روتین مناسب <em>تو</em></h1>
      <p className="auth-intro">با چند پاسخ کوتاه، محصولات نمونه متناسب با انتخابت را پیدا کن.</p>
      {!submitted ? <form className="auth-form" onSubmit={submit}>\n        <label htmlFor="fullName">نام و نام خانوادگی</label>\n        <input id="fullName" required maxLength={150} value={fullName} onChange={event=>setFullName(event.target.value)} placeholder="نام شما"/>\n        <label htmlFor="phone">شماره تماس</label>\n        <input id="phone" type="tel" inputMode="tel" required maxLength={20} pattern="[0-9۰-۹+()\\-\\s]{8,20}" value={phone} onChange={event=>setPhone(event.target.value)} placeholder="09xxxxxxxxx" dir="ltr"/>\n        <label htmlFor="concerns">درباره نیازها یا دغدغه‌های پوستت بنویس</label>\n        <textarea id="concerns" rows={4} maxLength={2000} value={concerns} onChange={event=>setConcerns(event.target.value)} placeholder="مثلاً خشکی، جوش، لک یا محصولی که استفاده می‌کنی..."/>
        <label htmlFor="skinType">نوع پوستت را چطور توصیف می‌کنی؟</label>
        <select id="skinType" value={skinType} onChange={event=>setSkinType(event.target.value)}>
          <option value="normal">معمولی</option><option value="dry">خشک</option><option value="combination">مختلط</option><option value="sensitive">حساس</option>
        </select>
        <label htmlFor="sensitive">آیا پوستت به محصولات جدید واکنش نشان می‌دهد؟</label>
        <select id="sensitive" value={sensitive} onChange={event=>setSensitive(event.target.value)}>
          <option value="no">معمولاً خیر</option><option value="yes">بله، گاهی حساس می‌شود</option>
        </select>
        {error && <p className="auth-message error">{error}</p>}
        <button className="auth-submit" disabled={loading}>{loading?"در حال بررسی...":"مشاهده پیشنهادها"}</button>
      </form> : <div className="quiz-results">
        {requestSent && <p className="auth-message success" role="status">درخواست شما با موفقیت ثبت شد. در ادامه با شما تماس خواهیم گرفت.</p>}\n        <h2>پیشنهادهای اولیه برای پوست {skinType==="dry"?"خشک":skinType==="combination"?"مختلط":skinType==="sensitive"?"حساس":"معمولی"}</h2>
        <p>این پیشنهادها صرفاً بر اساس پاسخ‌های انتخابی و اطلاعات نمونه محصولات هستند و جایگزین نظر متخصص پوست نیستند.{sensitive==="yes"?" پیش از استفاده از محصول جدید، تست حساسیت و بررسی ترکیبات را در نظر بگیر.":""}</p>
        <div className="quiz-product-list">{products.map(product=><Link className="quiz-product" href={"/products/"+product.slug} key={product.id}><Image src={product.image_url} alt={product.name} width={75} height={85} unoptimized/><span><strong>{product.name}</strong><small>{product.subtitle}</small></span></Link>)}</div>
        <button className="outline-button" onClick={()=>setSubmitted(false)}>تغییر پاسخ‌ها</button>
      </div>}
      <small className="auth-note">این ابزار نمایشی است و تشخیص یا توصیه پزشکی ارائه نمی‌کند.</small>
    </section>
  </main>;
}
