"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Profile = { id: number; full_name: string; email: string };\ntype CustomerOrder = { id: number; order_number: string; total: number; status: string; payment_status: string; created_at: string; items: { product_name: string; quantity: number; line_total: number }[] };

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000")
  .replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");

export default function AccountPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);\n  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem("lumiere_auth_token");
    if (!token) {
      router.replace("/login");
      return;
    }
    fetch(`${apiBase()}/api/v1/auth/me/`, {
      headers: { Authorization: `Token ${token}` },
    }).then(async response => {
      if (!response.ok) throw new Error("نشست شما معتبر نیست؛ دوباره وارد شوید.");
      const data = await response.json() as Profile;
      setProfile(data);
      setName(data.full_name);
    }).catch(err => {
      sessionStorage.removeItem("lumiere_auth_token");
      sessionStorage.removeItem("lumiere_user");
      setError(err instanceof Error ? err.message : "دریافت اطلاعات حساب ناموفق بود.");
    }).finally(() => setLoading(false));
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
        body: JSON.stringify({ full_name: name }),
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
        <button className="account-logout" onClick={logout}>خروج از حساب</button>
      </header>
      <section className="account-content">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>سلام، <em>{profile.full_name}</em></h1>
        <p className="auth-intro">از این بخش می‌توانی اطلاعات حساب خودت را مدیریت کنی.</p>
        <form className="auth-form account-form" onSubmit={saveProfile}>
          <label htmlFor="full_name">نام و نام خانوادگی</label>
          <input id="full_name" value={name} onChange={event => setName(event.target.value)} required maxLength={150}/>
          <label htmlFor="email">ایمیل</label>
          <input id="email" value={profile.email} readOnly dir="ltr"/>
          {message && <p className="auth-message success">{message}</p>}
          {error && <p className="auth-message error">{error}</p>}
          <button className="auth-submit" disabled={saving}>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</button>
        </form>
        <div className="account-orders">
          <h2>سفارش‌های من</h2>
          <p>هنوز سفارشی ثبت نکرده‌ای. بعد از فعال شدن ثبت سفارش، تاریخچه خریدهایت اینجا نمایش داده می‌شود.</p>
          <Link className="primary-button" href="/#products">مشاهده محصولات</Link>
        </div>
      </section>
    </main>
  );
}
