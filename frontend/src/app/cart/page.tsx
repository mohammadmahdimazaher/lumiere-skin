"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CartItem, cartSubtotal, readCart, writeCart } from "@/lib/cart";
import { toman } from "@/lib/products";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const refresh = () => setItems(readCart());
    window.addEventListener("lumiere-cart-updated", refresh);
    window.requestAnimationFrame(refresh);
    return () => window.removeEventListener("lumiere-cart-updated", refresh);
  }, []);
  function update(next: CartItem[]) {
    setItems(next);
    writeCart(next);
  }
  const subtotal = cartSubtotal(items);
  const shipping = subtotal >= 2000000 || subtotal === 0 ? 0 : 85000;
  return (
    <main className="cart-page">
      <header className="account-header"><Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link><Link href="/#products">ادامه خرید</Link></header>
      <section className="cart-content">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>سبد <em>خرید</em></h1>
        {items.length === 0 ? <div className="empty-cart"><p>سبد خریدت هنوز خالی است.</p><Link className="primary-button" href="/#products">مشاهده محصولات</Link></div> : <>
          <div className="cart-list">{items.map(item => <article className="cart-item" key={item.productId}>
            <Image src={item.image} alt={item.name} width={95} height={110} unoptimized/>
            <div className="cart-item-info"><h2>{item.name}</h2><p>{item.subtitle}</p><strong>{toman(item.price)}</strong></div>
            <div className="quantity-control"><button aria-label="کم کردن تعداد" onClick={() => update(items.map(row => row.productId === item.productId ? {...row, quantity: Math.max(1,row.quantity-1)} : row))}>−</button><span>{new Intl.NumberFormat("fa-IR").format(item.quantity)}</span><button aria-label="افزایش تعداد" disabled={item.quantity >= item.stock} onClick={() => update(items.map(row => row.productId === item.productId ? {...row, quantity: Math.min(row.stock,row.quantity+1)} : row))}>+</button></div>
            <button className="remove-item" onClick={() => update(items.filter(row => row.productId !== item.productId))}>حذف</button>
          </article>)}</div>
          <aside className="cart-summary"><div><span>جمع محصولات</span><strong>{toman(subtotal)}</strong></div><div><span>هزینه ارسال</span><strong>{shipping ? toman(shipping) : "رایگان"}</strong></div><div className="cart-total"><span>مبلغ نهایی</span><strong>{toman(subtotal + shipping)}</strong></div><Link className="primary-button" href="/checkout">ادامه و ثبت سفارش</Link><small>هزینه ارسال برای سفارش‌های بالای ۲ میلیون تومان رایگان است.</small></aside>
        </>}
      </section>
    </main>
  );
}
