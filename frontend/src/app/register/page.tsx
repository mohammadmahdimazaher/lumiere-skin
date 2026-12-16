"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type ApiErrors = Record<string, string[] | string>;

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirm) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }
    setLoading(true);
    try {
      const base = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");
      const response = await fetch(`${base}/api/v1/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullName, email, phone, password, password_confirm: confirm }),
      });
      const data = await response.json();
      if (!response.ok) {
        const details = data as ApiErrors;
        const first = Object.values(details).flat()[0];
        throw new Error(typeof first === "string" ? first : "ثبت‌نام انجام نشد. اطلاعات را بررسی کن.");
      }
      sessionStorage.setItem("lumiere_auth_token", data.token);
      sessionStorage.setItem("lumiere_user", JSON.stringify(data.user));
      setSuccess("حساب ساخته شد؛ در حال انتقال به پنل کاربری...");
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <Link className="wordmark auth-brand" href="/">LUMIÈRE <span>SKIN</span></Link>
        <p className="eyebrow">WELCOME TO YOUR RITUAL</p>
        <h1>ساخت حساب <em>کاربری</em></h1>
        <p className="auth-intro">برای همراهی با ما و مدیریت تجربه مراقبت از پوستت، حساب خودت را بساز.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="fullName">نام و نام خانوادگی</label>
          <input id="fullName" autoComplete="name" required maxLength={150} value={fullName} onChange={e => setFullName(e.target.value)} placeholder="نام شما" />
          <label htmlFor="phone">شماره موبایل</label>
          <input id="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} pattern="[0-9۰-۹+()\\-\\s]{8,20}" value={phone} onChange={e => setPhone(e.target.value)} placeholder="09xxxxxxxxx" dir="ltr" />
          <label htmlFor="email">ایمیل</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" dir="ltr" />
          <label htmlFor="password">رمز عبور</label>
          <input id="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} placeholder="حداقل ۸ کاراکتر" dir="ltr" />
          <label htmlFor="confirm">تکرار رمز عبور</label>
          <input id="confirm" type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="رمز عبور را دوباره وارد کن" dir="ltr" />
          {error && <p className="auth-message error" role="alert">{error}</p>}
          {success && <p className="auth-message success" role="status">{success}</p>}
          <button className="auth-submit" type="submit" disabled={loading}>{loading ? "در حال ساخت حساب..." : "ساخت حساب کاربری"}</button>
        </form>
        <p className="auth-foot">قبلاً حساب ساخته‌ای؟ <Link href="/login">ورود به حساب</Link></p>
        <small className="auth-note">LUMIÈRE SKIN یک پروژه نمایشی و نمونه‌کار است.</small>
      </section>
      <aside className="auth-aside"><span>THE ART OF SKINCARE</span><p>مراقبت آگاهانه،<br/><em>از همین‌جا آغاز می‌شود.</em></p></aside>
    </main>
  );
}
