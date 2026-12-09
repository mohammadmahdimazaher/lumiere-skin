"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CartItem, readCart, writeCart } from "@/lib/cart";
import { toman } from "@/lib/products";

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");

export default function CheckoutPage() {
  const router = useRouter();
  const [fullName,setFullName] = useState("");
  const [phone,setPhone] = useState("");
  const [province,setProvince] = useState("");
  const [city,setCity] = useState("");
  const [address,setAddress] = useState("");
  const [postalCode,setPostalCode] = useState("");
  const [notes,setNotes] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const [order,setOrder] = useState<{order_number:string;total:number}|null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const refresh = () => setItems(readCart());
    window.addEventListener("lumiere-cart-updated", refresh);
    window.requestAnimationFrame(refresh);
    return () => window.removeEventListener("lumiere-cart-updated", refresh);
  }, []);
  const subtotal = items.reduce((sum,item)=>sum+item.price*item.quantity,0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const token = sessionStorage.getItem("lumiere_auth_token");
    const cart = readCart();
    if (!token) { router.push("/login"); return; }
    if (!cart.length) { setError("سبد خرید خالی است."); return; }
    setLoading(true);
    try {
      const response = await fetch(`${apiBase()}/api/v1/orders/`, {
        method:"POST",
        headers:{"Content-Type":"application/json",Authorization:`Token ${token}`},
        body:JSON.stringify({
          full_name:fullName, phone, province, city, address, postal_code:postalCode, notes,
          items:cart.map(item=>({product_id:item.productId,quantity:item.quantity})),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        const first = Object.values(data).flat()[0];
        throw new Error(typeof first === "string" ? first : "ثبت سفارش انجام نشد؛ موجودی محصولات را بررسی کن.");
      }
      setOrder(data);
      writeCart([]);
      setItems([]);
    } catch(err) {
      setError(err instanceof Error ? err.message : "ارتباط با سرور برقرار نشد.");
    } finally { setLoading(false); }
  }

  if (order) return <main className="checkout-page"><section className="checkout-panel"><p className="eyebrow">ORDER RECEIVED</p><h1>سفارش ثبت <em>شد</em></h1><p>شماره سفارش: <strong>{order.order_number}</strong></p><p>مبلغ سفارش: <strong>{toman(order.total)}</strong></p><p className="auth-message success">سفارش ثبت شده اما پرداخت هنوز انجام نشده است. درگاه پرداخت واقعی در این نسخه متصل نیست.</p><Link className="primary-button" href="/account">مشاهده حساب و سفارش‌ها</Link></section></main>;

  return (
    <main className="checkout-page">
      <header className="account-header"><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><Link href="/cart">بازگشت به سبد</Link></header>
      <section className="checkout-panel">
        <p className="eyebrow">SECURE CHECKOUT</p><h1>اطلاعات <em>ارسال</em></h1>
        {!items.length ? <p>سبد خرید خالی است. <Link href="/#products">مشاهده محصولات</Link></p> : <>
          <p className="checkout-total">جمع محصولات: <strong>{toman(subtotal)}</strong></p>
          <form className="auth-form" onSubmit={submit}>
            <label htmlFor="fullName">نام و نام خانوادگی گیرنده</label><input id="fullName" required maxLength={150} value={fullName} onChange={e=>setFullName(e.target.value)}/>
            <label htmlFor="phone">شماره موبایل</label><input id="phone" required maxLength={20} value={phone} onChange={e=>setPhone(e.target.value)} dir="ltr" placeholder="0912..."/>
            <div className="checkout-two"><div><label htmlFor="province">استان</label><input id="province" required value={province} onChange={e=>setProvince(e.target.value)}/></div><div><label htmlFor="city">شهر</label><input id="city" required value={city} onChange={e=>setCity(e.target.value)}/></div></div>
            <label htmlFor="address">نشانی کامل</label><textarea id="address" required rows={3} value={address} onChange={e=>setAddress(e.target.value)}/>
            <label htmlFor="postal">کد پستی</label><input id="postal" required maxLength={20} value={postalCode} onChange={e=>setPostalCode(e.target.value)} dir="ltr"/>
            <label htmlFor="notes">توضیحات (اختیاری)</label><textarea id="notes" rows={2} value={notes} onChange={e=>setNotes(e.target.value)}/>
            {error && <p className="auth-message error" role="alert">{error}</p>}
            <button className="auth-submit" disabled={loading}>{loading ? "در حال ثبت سفارش..." : "ثبت سفارش (بدون پرداخت آنلاین)"}</button>
          </form>
          <small className="auth-note">پرداخت آنلاین در این نسخه غیرفعال است؛ سفارش با وضعیت «در انتظار پرداخت» ثبت می‌شود.</small>
        </>}
      </section>
    </main>
  );
}
