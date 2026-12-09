"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const base = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").split("/api/v1")[0].replace(/\/$/, "");
      const response = await fetch(`${base}/api/v1/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        const message = Array.isArray(data) ? data[0] : Object.values(data).flat()[0];
        throw new Error(typeof message === "string" ? message : "ورود انجام نشد.");
      }
      sessionStorage.setItem("lumiere_auth_token", data.token);
      sessionStorage.setItem("lumiere_user", JSON.stringify(data.user));
      router.push("/account");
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
        <p className="eyebrow">WELCOME BACK</p>
        <h1>خوش برگشتی <em>عزیزم</em></h1>
        <p className="auth-intro">برای ادامه تجربه مراقبت آگاهانه، وارد حساب کاربری خودت شو.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">ایمیل</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" dir="ltr" />
          <label htmlFor="password">رمز عبور</label>
          <input id="password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="رمز عبور" dir="ltr" />
          {error && <p className="auth-message error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={loading}>{loading ? "در حال ورود..." : "ورود به حساب"}</button>
        </form>
        <p className="auth-foot">حساب نداری؟ <Link href="/register">ثبت‌نام کن</Link></p>
        <small className="auth-note">LUMIÈRE SKIN یک پروژه نمایشی و نمونه‌کار است.</small>
      </section>
      <aside className="auth-aside"><span>THE ART OF SKINCARE</span><p>هر روز، فرصتی تازه<br/><em>برای مراقبت از خود.</em></p></aside>
    </main>
  );
}
