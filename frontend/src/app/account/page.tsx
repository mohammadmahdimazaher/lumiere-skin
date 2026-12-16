"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Profile = { id: number; full_name: string; email: string; phone: string };
type CustomerOrder = { id: number; order_number: string; total: number; status: string; payment_status: string; created_at: string; items: { product_name: string; quantity: number; line_total: number }[] };

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000")
  .replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");

export default function AccountPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ordersError, setOrdersError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const token = sessionStorage.getItem("lumiere_auth_token");
    if (!token) {
      router.replace("/login");
      return () => { active = false; };
    }

    async function loadAccount() {
      try {
        const response = await fetch(`${apiBase()}/api/v1/auth/me/`, {
          headers: { Authorization: `Token ${token}` },
        });
        if (!response.ok) throw new Error("نشست شما معتبر نیست؛ دوباره وارد شوید.");
        const data = await response.json() as Profile;
        if (!active) return;
        setProfile(data);
        setName(data.full_name);
        setPhone(data.phone || "");

        try {
          const orderResponse = await fetch(`${apiBase()}/api/v1/orders/`, {
            headers: { Authorization: `Token ${token}` },
          });
          if (!orderResponse.ok) throw new Error("دریافت سفارش‌ها در حال حاضر ممکن نیست.");
          const orderData = await orderResponse.json() as CustomerOrder[];
          if (active) setOrders(orderData);
        } catch {
          if (active) setOrdersError("اطلاعات حساب دریافت شد، اما بارگذاری سفارش‌ها ناموفق بود.");
        }
      } catch (err) {
        sessionStorage.removeItem("lumiere_auth_token");
        sessionStorage.removeItem("lumiere_user");
        if (active) setError(err instanceof Error ? err.message : "دریافت اطلاعات حساب ناموفق بود.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadAccount();
    return () => { active = false; };
  }, [router]);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = sessionStorage.getItem("lumiere_auth_token");
    if (!token) return router.replace("/login");
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch(`${apiBase()}/api/v1/auth/me/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Token ${token}` },
        body: JSON.stringify({ full_name: name, phone }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error("ذخیره اطلاعات انجام نشد.");
      setProfile(data);
      setMessage("اطلاعات حساب با موفقیت به‌روزرسانی شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ذخیره اطلاعات.");
    } finally {
      setSaving(false);
    }
  }

  async function cancelOrder(orderId: number) {
    const token = sessionStorage.getItem("lumiere_auth_token");
    if (!token) return router.replace("/login");
    setError("");
    try {
      const response = await fetch(`${apiBase()}/api/v1/orders/${orderId}/cancel/`, {
        method: "POST",
        headers: { Authorization: `Token ${token}` },
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || "لغو سفارش انجام نشد؛ ممکن است سفارش وارد مرحله پردازش شده باشد.");
      }
      const updated = await response.json() as CustomerOrder;
      setOrders(current => current.map(order => order.id === orderId ? updated : order));
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارتباط با سرور برقرار نشد.");
    }
  }

  async function logout() {
    const token = sessionStorage.getItem("lumiere_auth_token");
    if (token) {
      await fetch(`${apiBase()}/api/v1/auth/logout/`, {
        method: "POST", headers: { Authorization: `Token ${token}` },
      }).catch(() => undefined);
    }
    sessionStorage.removeItem("lumiere_auth_token");
    sessionStorage.removeItem("lumiere_user");
    router.replace("/");
  }

  if (loading) return <main className="account-page"><p>در حال دریافت اطلاعات حساب...</p></main>;
  if (!profile) return <main className="account-page"><p className="auth-message error">{error || "برای مشاهده حساب وارد شوید."}</p><Link href="/login">ورود به حساب</Link></main>;

  return (
    <main className="account-page">
      <header className="account-header">
        <Link className="wordmark" href="/">LUMIÈRE <span>SKIN</span></Link>
        <nav className="account-nav"><Link href="/">صفحه اصلی</Link><Link href="/cart">سبد خرید</Link><button className="account-logout" onClick={logout}>خروج از حساب</button></nav>
      </header>
      <section className="account-content">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>سلام، <em>{profile.full_name}</em></h1>
        <p className="auth-intro">از این بخش می‌توانی اطلاعات حساب خودت را مدیریت کنی.</p>
        <form className="auth-form account-form" onSubmit={saveProfile}>
          <label htmlFor="full_name">نام و نام خانوادگی</label>
          <input id="full_name" value={name} onChange={event => setName(event.target.value)} required maxLength={150}/>
          <label htmlFor="phone">شماره تماس</label>
          <input id="phone" type="tel" value={phone} onChange={event => setPhone(event.target.value)} required maxLength={20} dir="ltr"/>
          <label htmlFor="email">ایمیل</label>
          <input id="email" value={profile.email} readOnly dir="ltr"/>
          {message && <p className="auth-message success">{message}</p>}
          {error && <p className="auth-message error">{error}</p>}
          <button className="auth-submit" disabled={saving}>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</button>
        </form>
        <div className="account-orders">
          <h2>سفارش‌های من</h2>
          {ordersError && <p className="auth-message error" role="status">{ordersError}</p>}
          {!ordersError && orders.length === 0 && <p>هنوز سفارشی ثبت نکرده‌ای.</p>}{orders.map(order => <article className="order-card" key={order.id}><div><strong>سفارش {order.order_number}</strong><small>{new Date(order.created_at).toLocaleDateString("fa-IR")}</small></div><p>{order.items.map(item => `${item.product_name} × ${item.quantity}`).join("، ")}</p><div className="order-card-bottom"><span>{new Intl.NumberFormat("fa-IR").format(order.total)} تومان</span><span>{order.payment_status === "pending" ? "در انتظار پرداخت" : order.payment_status}</span><span>{order.status === "pending" ? "در انتظار تأیید" : order.status === "cancelled" ? "لغو شده" : order.status}</span></div>{order.status === "pending" && order.payment_status === "pending" && <button className="remove-item" onClick={() => cancelOrder(order.id)}>لغو سفارش</button>}</article>)}
          <Link className="primary-button" href="/#products">مشاهده محصولات</Link>
        </div>
      </section>
    </main>
  );
}
