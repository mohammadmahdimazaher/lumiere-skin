"use client";

import { useMemo, useState } from "react";
import styles from "./dashboard.module.css";

const nav = [
  { id: "overview", label: "نمای کلی", icon: "◫" },
  { id: "orders", label: "سفارش‌ها", icon: "▤", count: "—" },
  { id: "products", label: "محصولات", icon: "◇" },
  { id: "customers", label: "مشتریان", icon: "♙" },
  { id: "consultations", label: "درخواست‌های مشاوره", icon: "✳", count: "—" },
];
const quick = [
  { title: "افزودن محصول", desc: "محصول تازه‌ای به فروشگاه اضافه کن", icon: "＋", target: "products" },
  { title: "بررسی سفارش‌ها", desc: "سفارش‌های ثبت‌شده را پیگیری کن", icon: "↗", target: "orders" },
  { title: "درخواست‌های پوست", desc: "پیام‌های مشتریان را بررسی کن", icon: "✳", target: "consultations" },
];
const titles: Record<string,string> = { overview: "نمای کلی", orders: "مدیریت سفارش‌ها", products: "مدیریت محصولات", customers: "مشتریان", consultations: "درخواست‌های مشاوره" };

export default function DashboardPage() {
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");
  const heading = useMemo(() => titles[active] || "نمای کلی", [active]);

  return (
    <main className={styles.shell} dir="rtl">
      <aside className={styles.sidebar}>
        <a className={styles.brand} href="/" aria-label="Lumière Skin">
          <span className={styles.brandMark}>L</span>
          <span><b>LUMIÈRE</b><small>SKIN · ADMIN STUDIO</small></span>
        </a>
        <div className={styles.storeLabel}>فضای مدیریت فروشگاه</div>
        <nav className={styles.nav}>
          <span className={styles.navCaption}>منوی اصلی</span>
          {nav.map(item => <button key={item.id} className={active === item.id ? styles.navActive : styles.navItem} onClick={() => setActive(item.id)}>
            <span className={styles.navIcon}>{item.icon}</span><span>{item.label}</span>{item.count && <small>{item.count}</small>}
          </button>)}
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.helpCard}><span className={styles.helpSpark}>✧</span><b>همه‌چیز مرتب است؟</b><p>فروشگاهت را از یک فضای ساده مدیریت کن.</p></div>
          <a className={styles.backLink} href="/"><span>↙</span> بازگشت به فروشگاه</a>
          <div className={styles.profile}><div className={styles.avatar}>LS</div><div><b>مدیر فروشگاه</b><small>مدیریت LUMIÈRE</small></div><span className={styles.more}>•••</span></div>
        </div>
      </aside>

      <section className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}>LUMIÈRE SKIN <span>/</span> <b>{heading}</b></div>
          <div className={styles.topActions}>
            <span className={styles.live}><i/> فضای مدیریت</span>
            <a className={styles.storeButton} href="/">مشاهده فروشگاه <span>↗</span></a>
          </div>
        </header>
        <div className={styles.content}>
          <div className={styles.pageIntro}>
            <div><div className={styles.eyebrow}>TUESDAY · STORE OVERVIEW</div><h1>{active === "overview" ? "روزت بخیر، مدیر عزیز" : heading}</h1><p>{active === "overview" ? "اینجا همه چیز برای مدیریت آرام و دقیق فروشگاه آماده است." : "مدیریت ساده و منظم بخش‌های مختلف فروشگاه."}</p></div>
            <div className={styles.dateChip}><span>◷</span> پنل مدیریت فروشگاه</div>
          </div>

          {active === "overview" ? <>
            <section className={styles.hero}>
              <div className={styles.heroText}><span className={styles.heroKicker}>THE BEAUTY OF BEING ORGANIZED</span><h2>مدیریت فروشگاه،<br/><em>با آرامش و دقت.</em></h2><p>از محصولات تا سفارش‌ها و درخواست‌های مشتریان؛ همه‌چیز در یک نگاه.</p><button onClick={() => setActive("products")} className={styles.heroButton}>مدیریت فروشگاه <span>←</span></button></div>
              <div className={styles.heroArt}><div className={styles.orbit orbitOne}/><div className={styles.orbit orbitTwo}/><div className={styles.artCircle}><span> L </span><small>SKINCARE<br/>CURATED WITH CARE</small></div><div className={styles.artLeaf}>✳</div></div>
              <div className={styles.heroNumber}>01 <span>/ CONTROL CENTER</span></div>
            </section>

            <div className={styles.sectionHeading}><div><span className={styles.sectionEyebrow}>YOUR STORE AT A GLANCE</span><h3>خلاصه فروشگاه</h3></div><span className={styles.muted}>آمار زنده پس از اتصال سرویس مدیریت نمایش داده می‌شود</span></div>
            <div className={styles.stats}>
              <article className={styles.statCard}><div className={styles.statTop}><span>کل سفارش‌ها</span><i>▤</i></div><strong>—</strong><small>نمای کلی سفارش‌های ثبت‌شده</small></article>
              <article className={styles.statCard}><div className={styles.statTop}><span>محصولات فعال</span><i>◇</i></div><strong>—</strong><small>محصولات قابل نمایش در فروشگاه</small></article>
              <article className={styles.statCard}><div className={styles.statTop}><span>مشتریان</span><i>♙</i></div><strong>—</strong><small>حساب‌های ساخته‌شده</small></article>
              <article className={styles.statCard}><div className={styles.statTop}><span>درخواست‌های مشاوره</span><i>✳</i></div><strong>—</strong><small>پیام‌های راهنمای روتین پوست</small></article>
            </div>

            <div className={styles.lowerGrid}>
              <section className={styles.quickPanel}><div className={styles.sectionHeading}><div><span className={styles.sectionEyebrow}>SHORTCUTS</span><h3>دسترسی سریع</h3></div></div>
                <div className={styles.quickList}>{quick.map((item,i)=><button className={styles.quickItem} key={item.target} onClick={()=>setActive(item.target)}><span className={styles.quickIcon}>{item.icon}</span><span className={styles.quickCopy}><b>{item.title}</b><small>{item.desc}</small></span><span className={styles.quickArrow}>←</span></button>)}</div>
              </section>
              <section className={styles.notePanel}><span className={styles.noteIcon}>✧</span><span className={styles.sectionEyebrow}>A LITTLE REMINDER</span><h3>تجربه‌ای که<br/><em>با جزئیات ساخته می‌شود.</em></h3><p>رسیدگی به جزئیات کوچک، تجربه‌ای ماندگار برای مشتریان LUMIÈRE می‌سازد.</p><span className={styles.noteLine}/></section>
            </div>
          </> : <section className={styles.modulePanel}>
            <div className={styles.moduleHeader}><div><span className={styles.sectionEyebrow}>LUMIÈRE MANAGEMENT</span><h2>{heading}</h2><p>این بخش برای مدیریت دقیق اطلاعات فروشگاه طراحی شده است.</p></div>
              <label className={styles.search}><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جستجو در این بخش..." /></label>
            </div>
            <div className={styles.emptyState}><div className={styles.emptyIcon}>{nav.find(n=>n.id===active)?.icon}</div><h3>{active==="consultations"?"درخواست‌های راهنمای پوست":heading}</h3><p>نمای اختصاصی این بخش آماده شده؛ اتصال امن به اطلاعات واقعی و عملیات مدیریتی در مرحله بعدی انجام می‌شود.</p><button onClick={()=>setActive("overview")}>بازگشت به نمای کلی</button></div>
          </section>}
          <footer className={styles.footer}><span>© LUMIÈRE SKIN</span><span>DESIGNED FOR CARE · BUILT FOR CLARITY</span></footer>
        </div>
      </section>
    </main>
  );
}
