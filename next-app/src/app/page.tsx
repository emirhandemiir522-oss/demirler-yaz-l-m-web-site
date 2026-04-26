"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import {
  Home,
  Briefcase,
  Users,
  HelpCircle,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp,
  Wallet,
  UserCheck,
  Maximize2,
  Puzzle,
  Bot,
  Monitor,
  BarChart3,
  Clock,
  ChevronDown,
  Handshake,
} from "lucide-react"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal"
import { LogoCloud } from "@/components/ui/logo-cloud-4"
import { useForm } from "@formspree/react"
import { CalButton } from "@/components/ui/cal-button"

/* ──────────────────────────────────────────────
   NAV ITEMS
   ────────────────────────────────────────────── */
const navItems = [
  { name: "Ana Sayfa", url: "#hero", icon: Home },
  { name: "Hizmetler", url: "#hizmetler", icon: Briefcase },
  { name: "Hakkımızda", url: "#hakkimizda", icon: Users },
  { name: "Referanslar", url: "#referanslar", icon: Handshake },
  { name: "SSS", url: "#sss", icon: HelpCircle },
  { name: "İletişim", url: "#iletisim", icon: Mail },
]

/* ──────────────────────────────────────────────
   HELPERS
   ────────────────────────────────────────────── */
function FadeIn({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t)
    function step(now: number) {
      const p = Math.min((now - start) / duration, 1)
      setVal(Math.round(ease(p) * to))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, to])

  return (
    <span ref={ref} className="gradient-text font-[var(--font-heading)] text-5xl font-medium leading-none">
      {val}
      <sup className="text-lg font-semibold font-sans ml-0.5">{suffix}</sup>
    </span>
  )
}

/* ──────────────────────────────────────────────
   PARTNER LOGOS
   ────────────────────────────────────────────── */
const partnerLogos = [
  { src: "https://svgl.app/library/openai_wordmark_light.svg", alt: "OpenAI" },
  { src: "https://svgl.app/library/vercel_wordmark.svg", alt: "Vercel" },
  { src: "https://svgl.app/library/github_wordmark_light.svg", alt: "GitHub" },
  { src: "https://svgl.app/library/supabase_wordmark_light.svg", alt: "Supabase" },
  { src: "https://svgl.app/library/nvidia-wordmark-light.svg", alt: "Nvidia" },
  { src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg", alt: "Claude AI" },
  { src: "https://svgl.app/library/turso-wordmark-light.svg", alt: "Turso" },
  { src: "https://svgl.app/library/clerk-wordmark-light.svg", alt: "Clerk" },
  { src: "https://svgl.app/library/nextjs_wordmark_light.svg", alt: "Next.js" },
  { src: "https://svgl.app/library/typescript_wordmark.svg", alt: "TypeScript" },
]

/* ──────────────────────────────────────────────
   FAQ DATA
   ────────────────────────────────────────────── */
const faqData = [
  { q: "Yapay zeka çözümleri hangi sektörlere uygulanabilir?", a: "Yapay zeka çözümlerimiz sektör fark etmeksizin; e-ticaret, sağlık, finans, lojistik, üretim ve hizmet sektörü dahil olmak üzere her alanda uygulanabilir. Her işletmenin ihtiyacına göre özelleştirilmiş çözümler üretiyoruz." },
  { q: "Proje süreci nasıl işliyor?", a: "İlk olarak ücretsiz bir keşif görüşmesi yapıyoruz. İhtiyaçlarınızı analiz ettikten sonra size özel bir proje planı sunuyoruz. Geliştirme sürecinde düzenli geri bildirim toplantıları yaparak projenizi şeffaf bir şekilde ilerletiyoruz." },
  { q: "Projeler ne kadar sürede tamamlanıyor?", a: "Proje kapsamına bağlı olarak süre değişkenlik gösterir. Basit otomasyon projeleri 2 gün – 1 hafta, özel yazılım projeleri ise 2 ay içinde tamamlanır. Keşif görüşmesinde size net bir zaman çizelgesi sunuyoruz." },
  { q: "Proje tesliminden sonra destek sağlıyor musunuz?", a: "Evet, tüm projelerimizde teslim sonrası bakım ve teknik destek hizmeti sunuyoruz. 7/24 destek ekibimiz ile karşılaşabileceğiniz sorunlara hızlıca müdahale ediyoruz." },
  { q: "Fiyatlandırma nasıl belirleniyor?", a: "Fiyatlandırma, projenin kapsamı, karmaşıklığı ve süresine göre belirlenir. Ücretsiz keşif görüşmemizde ihtiyaçlarınızı dinledikten sonra size şeffaf ve detaylı bir teklif sunuyoruz." },
  { q: "Mevcut sistemlerimize entegrasyon yapabiliyor musunuz?", a: "Evet, geliştirdiğimiz çözümler mevcut ERP, CRM ve diğer iş yazılımlarınızla sorunsuz entegre olacak şekilde tasarlanır. API tabanlı entegrasyonlarla mevcut altyapınızı bozmadan yeni özellikler ekliyoruz." },
  { q: "Yapay zekâ otomasyonu nedir, işime nasıl fayda sağlar?", a: "Yapay zekâ otomasyonu; tekrarlayan işleri insanlar yerine akıllı sistemlere devretmenizi sağlar. Böylece hem zaman kazanır, hem hata oranını düşürür, hem de ekibinizin odağını gerçekten önemli işlere kaydırırsınız." },
]

/* ──────────────────────────────────────────────
   FAQ ITEM
   ────────────────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${open ? "border-primary/40" : "border-border hover:border-primary/30"}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer">
        <span className={`text-sm font-semibold transition-colors ${open ? "text-gold-light" : "text-silver-light"}`}>{q}</span>
        <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
        <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</p>
      </motion.div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   CONTACT FORM (Formspree)
   ────────────────────────────────────────────── */
function ContactForm() {
  const [state, handleSubmit, reset] = useForm("mojkzlez")
  const [countdown, setCountdown] = useState(2)
  const [showSuccess, setShowSuccess] = useState(false)

  // Başarılı gönderim sonrası 2 saniyelik geri sayım + otomatik reset
  useEffect(() => {
    if (!state.succeeded) return
    setShowSuccess(true)
    setCountdown(2)
    let c = 2
    const interval = setInterval(() => {
      c -= 1
      setCountdown(c)
      if (c <= 0) {
        clearInterval(interval)
        setShowSuccess(false)
        reset()
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [state.succeeded])

  const inputClass = "w-full bg-[rgba(255,255,255,0.03)] border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all caret-white"

  const errors = state.errors as unknown as Array<{ field?: string; message: string }> | undefined

  return (
    <div className="bg-card border border-border rounded-xl p-8 relative overflow-hidden" style={{ minHeight: "370px" }}>

      {/* Başarı ekranı */}
      <motion.div
        initial={false}
        animate={showSuccess ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`absolute inset-0 flex flex-col items-center justify-center text-center p-8 ${showSuccess ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 bg-primary/10 border border-primary/30 rounded-full">
          <ArrowRight className="w-7 h-7 text-primary rotate-[-90deg]" />
        </div>
        <h3 className="font-[var(--font-heading)] text-xl font-medium text-white mb-2">Mesajınız İletildi!</h3>
        <p className="text-sm text-muted-foreground mb-6">En kısa sürede size dönüş yapacağız.</p>
        <div className="w-32 h-1 bg-border rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "100%" }}
            animate={showSuccess ? { width: "0%" } : { width: "100%" }}
            transition={{ duration: 2, ease: "linear" }}
          />
        </div>
        <p className="text-xs text-muted-foreground/50 mt-2">{countdown}s</p>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={false}
        animate={showSuccess ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={showSuccess ? "pointer-events-none" : "pointer-events-auto"}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Honeypot — spam koruması */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Adınız</label>
            <input type="text" name="name" required placeholder="Ad Soyad" className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">E-Posta</label>
            <input type="email" name="email" required placeholder="ornek@email.com" className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Mesajınız</label>
            <textarea rows={4} name="message" required placeholder="Projenizden kısaca bahsedin..." className={inputClass + " resize-y"} />
          </div>

          {/* API hata mesajları */}
          {errors && errors.length > 0 && (
            <div className="flex flex-col gap-1">
              {errors.map((err, i) => (
                <p key={i} className="text-sm text-red-400 text-center">
                  {err.message}
                </p>
              ))}
            </div>
          )}

          <button
            type="submit"
            disabled={state.submitting}
            className="btn-shimmer w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg text-black gold-gradient-bg hover:shadow-lg hover:shadow-gold/30 transition-shadow disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {state.submitting ? "Gönderiliyor..." : "Gönder"} <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      {/* NAVBAR */}
      <NavBar items={navItems} />


{/* ════════ HERO ════════ */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="animate-orb absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.22)_0%,transparent_70%)] blur-[100px]" />
          <div className="animate-orb-slow absolute top-1/3 -right-20 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(160,160,160,0.14)_0%,transparent_70%)] blur-[100px]" style={{ animationDelay: "-8s" }} />
          <div className="animate-orb-mid absolute -bottom-20 left-1/3 w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,215,0,0.10)_0%,transparent_70%)] blur-[100px]" style={{ animationDelay: "-14s" }} />
        </div>
        <div className="grid-overlay absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="lg:text-left text-center">
            <FadeIn>
              <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-primary border border-border rounded-full px-4 py-1.5 bg-primary/5 mb-6">
                Yapay Zeka &amp; Yazılım Çözümleri
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="font-[var(--font-display)] text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[0.97] tracking-wide mb-6">
                İşletmenizi<br />
                <em className="gradient-text not-italic">Yapay&nbsp;Zeka</em> ile<br />
                Güçlendirin
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted-foreground text-base leading-relaxed max-w-md lg:mx-0 mx-auto mb-8">
                Tekrar eden süreçlerinizi otomatize edin, müşteri deneyiminizi iyileştirin ve veriye dayalı kararlar alın.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex items-center gap-4 flex-wrap lg:justify-start justify-center">
                <CalButton className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg text-black gold-gradient-bg hover:shadow-lg hover:shadow-gold/30 transition-shadow cursor-pointer">
                  Görüşme Ayarla <ArrowRight className="w-4 h-4" />
                </CalButton>
                <a href="#hizmetler" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg border border-silver/30 text-silver-light hover:border-primary hover:text-gold-light transition-colors">
                  Hizmetlerimiz
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="flex items-center justify-center lg:order-none order-first">
            <div className="relative w-72 h-72 flex items-center justify-center">
              <div className="animate-spin-cw absolute w-[280px] h-[280px] rounded-full border border-primary/20">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gold-light rounded-full shadow-[0_0_10px_var(--color-gold-light)]" />
              </div>
              <div className="animate-spin-ccw absolute w-[200px] h-[200px] rounded-full border border-silver/25">
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-silver rounded-full shadow-[0_0_8px_var(--color-silver)]" />
              </div>
              <div className="animate-spin-cw-slow absolute w-[130px] h-[130px] rounded-full border border-gold-light/30" />
              <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 border border-primary/30">
                <svg width="36" height="36" viewBox="0 0 56 56" fill="none">
                  <path d="M28 4L52 46H4L28 4Z" fill="url(#tf)" stroke="url(#ts)" strokeWidth="1.2" />
                  <defs>
                    <linearGradient id="tf" x1="28" y1="4" x2="28" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#FFD700" stopOpacity="0.5" /><stop offset="1" stopColor="#8B6914" stopOpacity="0.2" /></linearGradient>
                    <linearGradient id="ts" x1="4" y1="4" x2="52" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#FFD700" /><stop offset="1" stopColor="#C9A84C" /></linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-primary animate-scroll-pulse" />
          <span className="text-[0.65rem] tracking-widest uppercase">Kaydır</span>
        </div>
      </section>

      {/* ════════ STATS ════════ */}
      <section className="relative py-12 border-y border-border bg-[linear-gradient(90deg,transparent_0%,rgba(201,168,76,0.04)_20%,rgba(201,168,76,0.07)_50%,rgba(201,168,76,0.04)_80%,transparent_100%)]">
        <div className="max-w-3xl mx-auto flex items-center justify-center flex-wrap gap-y-8">
          {[
            { to: 50, suffix: "+", label: "Tamamlanan Proje" },
            { to: 100, suffix: "%", label: "Müşteri Memnuniyeti" },
            { symbol: "∞", label: "Ölçeklenebilirlik" },
          ].map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <div className="hidden sm:block w-px h-11 bg-gradient-to-b from-transparent via-border to-transparent mx-8" />}
              <div className="flex-1 min-w-[140px] text-center">
                {"symbol" in s ? (
                  <span className="gradient-text font-[var(--font-heading)] text-5xl font-medium leading-none">{s.symbol}</span>
                ) : (
                  <Counter to={s.to!} suffix={s.suffix!} />
                )}
                <div className="mt-1 text-xs font-medium tracking-widest uppercase text-muted-foreground">{s.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ════════ SERVICES ════════ */}
      <section id="hizmetler" className="py-28 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">Hizmetler</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-3">Neler Yapıyoruz?</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">İşletmenizin ihtiyaçlarına özel, ölçeklenebilir yazılım ve yapay zeka çözümleri</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: Bot, title: "Yapay Zeka Destekli Otomasyon", desc: "İşletmenizin manuel ve tekrarlayan iş süreçlerini akıllı sistemlerle otomatize ediyoruz. Ekip büyütmeden iş hacminizi artırmanızı sağlıyoruz." },
              { icon: Monitor, title: "Özel Yazılım Geliştirme", desc: "İşletmenizin ihtiyaçlarına göre sıfırdan tasarlanmış, ölçeklenebilir web ve masaüstü uygulamaları geliştiriyoruz." },
              { icon: BarChart3, title: "Veri Analitiği & Raporlama", desc: "İşletmenizin verilerini anlamlı içgörülere dönüştürüyoruz. Hızlı ve doğru karar almanıza zemin hazırlıyoruz." },
              { icon: Clock, title: "Dijital Dönüşüm Danışmanlığı", desc: "Mevcut iş süreçlerinizi analiz ediyor, teknoloji ile nasıl daha verimli hale getirebileceğinizi birlikte planlıyoruz." },
            ].map((svc, i) => (
              <FadeIn key={svc.title} delay={i * 0.1}>
                <div className="group relative p-7 bg-card border border-border rounded-xl transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(201,168,76,0.12)]">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/8 border border-border rounded-lg mb-5 group-hover:bg-primary/14 group-hover:border-primary/30 transition-colors">
                    <svc.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-xl font-medium text-white mb-2">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                  <div className="w-8 h-px bg-gradient-to-r from-gold-light to-gold-dark mt-5 opacity-60" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ STICKY SCROLL — SÜREÇ ════════ */}
      <section className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">Süreç</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-3">Nasıl Çalışıyoruz?</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Projelerinizi baştan sona şeffaf ve planlı bir şekilde yürütüyoruz</p>
          </FadeIn>
          <StickyScroll
            content={[
              {
                title: "1. Keşif Görüşmesi",
                description: "İşletmenizin ihtiyaçlarını ve hedeflerini anlamak için ücretsiz bir keşif görüşmesi yapıyoruz. Mevcut süreçlerinizi analiz edip fırsatları belirliyoruz.",
                content: (
                  <div className="h-full w-full flex items-center justify-center">
                    <Bot className="w-20 h-20 text-black/60" />
                  </div>
                ),
              },
              {
                title: "2. Planlama & Tasarım",
                description: "İhtiyaçlarınıza özel bir proje planı ve teknik mimari oluşturuyoruz. Zaman çizelgesi, maliyet ve beklentiler konusunda tam şeffaflık sağlıyoruz.",
                content: (
                  <div className="h-full w-full flex items-center justify-center">
                    <Monitor className="w-20 h-20 text-black/60" />
                  </div>
                ),
              },
              {
                title: "3. Geliştirme & Test",
                description: "Agile metodoloji ile geliştirme sürecini yürütüyoruz. Düzenli sprint toplantıları ve demo'larla ilerlemeyi birlikte takip ediyoruz.",
                content: (
                  <div className="h-full w-full flex items-center justify-center">
                    <BarChart3 className="w-20 h-20 text-black/60" />
                  </div>
                ),
              },
              {
                title: "4. Teslim & Destek",
                description: "Projenizi canlıya alıyor, eğitim veriyoruz. 7/24 teknik destek ve bakım hizmetiyle sürekli yanınızda oluyoruz.",
                content: (
                  <div className="h-full w-full flex items-center justify-center">
                    <Clock className="w-20 h-20 text-black/60" />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {/* ════════ ABOUT ════════ */}
      <section id="hakkimizda" className="py-28">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">Hakkımızda</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-6">Teknoloji Ortağınız</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Demirler Yazılım; işletmelerin dijital dönüşüm süreçlerinde yanlarında olmak için kurulmuş bir yazılım ve yapay zeka çözümleri firmasıdır.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Teknolojinin karmaşıklığını siz için sadeliğe dönüştürüyor, işinizin büyümesine odaklanmanızı sağlıyoruz.
            </p>
          </FadeIn>
          <div className="flex flex-col gap-4">
            {[
              { mark: "◈", label: "Misyon", text: "Yapay zekanın gücünü her ölçekteki işletmenin erişebileceği bir araç haline getirmek." },
              { mark: "⬡", label: "Vizyon", text: "Türkiye'de ve bölgede, yapay zeka destekli iş otomasyonu alanında öncü bir yazılım firması olmak." },
            ].map((p, i) => (
              <FadeIn key={p.label} delay={0.15 + i * 0.1}>
                <div className="flex gap-4 p-5 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors">
                  <span className="gradient-text text-xl leading-tight shrink-0">{p.mark}</span>
                  <div>
                    <strong className="block text-xs font-semibold tracking-widest uppercase text-silver-light mb-1">{p.label}</strong>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ WHY US ════════ */}
      <section className="py-28 bg-[#0b0b0b] border-y border-border">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">Neden Biz?</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white">Farkımızı Yaratıyoruz</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { num: "01", title: "Özelleştirilmiş Çözümler", desc: "Her işletmenin ihtiyacı farklıdır. Hazır şablonlar değil, size özel geliştirilen sistemler sunuyoruz." },
              { num: "02", title: "Ölçeklenebilir Altyapı", desc: "Bugün küçük başlayıp yarın büyüyebileceğiniz, esnek ve sağlam yazılım mimarileri inşa ediyoruz." },
              { num: "03", title: "Sürekli Destek", desc: "Proje tesliminin ardından da yanınızdayız. 7/24 teknik destek ve bakım hizmeti sağlıyoruz." },
            ].map((c, i) => (
              <FadeIn key={c.num} delay={i * 0.1}>
                <div className="group relative p-8 bg-card border border-border rounded-xl overflow-hidden transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_10px_36px_rgba(201,168,76,0.1)]">
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="block font-[var(--font-display)] text-5xl leading-none gradient-text opacity-40 mb-5">{c.num}</span>
                  <h3 className="font-[var(--font-heading)] text-xl font-medium text-white mb-3">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ ADVANTAGES ════════ */}
      <section className="py-28 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">Avantajlar</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-3">Yapay Zekanın Avantajları</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Yapay zeka ile çalıştığınızda otomasyonların işinize kattığı temel kazanımlar</p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { icon: TrendingUp, title: "Artan Verimlilik", desc: "Süreçlerinizi otomasyonla hızlandırır, zaman kazandırır. Manuel iş yükünü azaltarak ekibinizin stratejik işlere odaklanmasını sağlar." },
              { icon: Wallet, title: "Düşük Maliyet", desc: "Manuel işi azaltıp operasyon maliyetlerinizi düşürür. Daha az kaynakla daha fazla iş çıkarmanızı mümkün kılar." },
              { icon: UserCheck, title: "Müşteri Memnuniyeti", desc: "Müşterilerinize her kanalda daha kişisel deneyimler sunarsınız. Hızlı yanıt ve proaktif hizmetle sadakat oluşturursunuz." },
              { icon: Maximize2, title: "Ölçeklenebilirlik", desc: "Büyüyen iş hacmine ek ekip kurmadan uyum sağlarsınız." },
              { icon: Puzzle, title: "Uyumlu Çözümler", desc: "Değişen ihtiyaçlara göre otomasyonlarınızı kolayca güncelleriz." },
            ].map((a, i) => (
              <FadeIn key={a.title} delay={i * 0.1}>
                <div className="group p-8 bg-card border border-border rounded-xl text-center transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(201,168,76,0.12)]">
                  <div className="w-16 h-16 flex items-center justify-center mx-auto mb-5 bg-primary/8 border border-border rounded-full group-hover:bg-primary/14 group-hover:border-primary/40 transition-colors">
                    <a.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-xl font-medium text-white mb-3">{a.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ İŞ ORTAKLARI ════════ */}
      <section id="referanslar" className="py-24 border-t border-border bg-[#0b0b0b]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">
              Referanslar
            </span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-3">
              Çözümlerimizin Arkasındaki Güç
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Projelerimizde kullandığımız, sektörün en güvenilir ve yenilikçi teknoloji altyapılarıyla işletmenize değer katıyoruz
            </p>
          </FadeIn>
          <LogoCloud logos={partnerLogos} />
        </div>
      </section>

      {/* ════════ FAQ ════════ */}
      <section id="sss" className="py-28 border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">SSS</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white">Sıkça Sorulan Sorular</h2>
          </FadeIn>
          <div className="flex flex-col gap-3">
            {faqData.map((item, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <FaqItem q={item.q} a={item.a} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CONTACT ════════ */}
      <section id="iletisim" className="py-28 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-border rounded-full px-3 py-1 bg-primary/5 mb-4">İletişim</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white mb-4">Bilgi Alın</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">Projeniz hakkında bilgi almak veya ücretsiz keşif görüşmesi ayarlamak için bize ulaşın.</p>

              <div className="flex flex-col gap-3 mb-8">
                <a href="tel:05456581639" className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/40 hover:bg-primary/5 transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/8 border border-border rounded-lg shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-[0.65rem] font-semibold tracking-widest uppercase text-muted-foreground/60">Telefon</span>
                    <span className="text-sm font-medium text-silver-light">0545 658 1639</span>
                  </div>
                </a>
                <a href="mailto:yazilimdemirler@gmail.com" className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/40 hover:bg-primary/5 transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/8 border border-border rounded-lg shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-[0.65rem] font-semibold tracking-widest uppercase text-muted-foreground/60">E-Posta</span>
                    <span className="text-sm font-medium text-silver-light">yazilimdemirler@gmail.com</span>
                  </div>
                </a>
              </div>

              <div>
                <p className="text-[0.7rem] font-semibold tracking-widest uppercase text-muted-foreground/50 mb-3">Hemen randevu almak için:</p>
                <CalButton className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg text-black gold-gradient-bg hover:shadow-lg hover:shadow-gold/30 transition-shadow cursor-pointer">
                  Görüşme Ayarla
                </CalButton>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="bg-[#050505] border-t border-border py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-10 mb-12">
            <div className="flex-[1.4]">
              <Image src="/logo.png" alt="Demirler Yazılım" width={160} height={52} className="h-13 w-auto mb-4 object-contain" />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Yapay zeka ve yazılım çözümleriyle işletmenizin geleceğini şekillendiriyoruz.
              </p>
            </div>
            <div className="flex gap-12 flex-1">
              <div>
                <h4 className="text-[0.7rem] font-bold tracking-[0.14em] uppercase text-primary mb-4">Hizmetler</h4>
                <ul className="flex flex-col gap-2">
                  {["YZ Destekli Otomasyon", "Özel Yazılım", "Veri Analitiği", "Dijital Dönüşüm"].map((s) => (
                    <li key={s}><a href="#hizmetler" className="text-sm text-muted-foreground hover:text-silver-light transition-colors">{s}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[0.7rem] font-bold tracking-[0.14em] uppercase text-primary mb-4">Firma</h4>
                <ul className="flex flex-col gap-2">
                  <li><a href="#hakkimizda" className="text-sm text-muted-foreground hover:text-silver-light transition-colors">Hakkımızda</a></li>
                  <li><a href="#sss" className="text-sm text-muted-foreground hover:text-silver-light transition-colors">SSS</a></li>
                  <li><a href="#iletisim" className="text-sm text-muted-foreground hover:text-silver-light transition-colors">İletişim</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-6" />
          <div className="text-center text-xs text-muted-foreground/50 tracking-wider">
            © 2025 Demirler Yazılım. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </>
  )
}
