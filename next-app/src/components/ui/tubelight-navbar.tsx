"use client"
import React, { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { LucideIcon, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { CalButton } from "@/components/ui/cal-button"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const [isMobile, setIsMobile] = useState(false)
  const clickedRef = useRef(false)
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Ekran boyutu
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Scroll'a göre aktif section tespiti
  useEffect(() => {
    // url'den section id'lerini çıkar → "#hero" → "hero"
    const sectionIds = items
      .map((item) => item.url.replace("#", ""))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        // Tıklanmış ise scroll observer'ı kısa süre devre dışı bırak
        if (clickedRef.current) return

        // Görünümdeki en büyük section'ı bul
        let maxRatio = 0
        let activeSectionId = ""

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio
            activeSectionId = entry.target.id
          }
        })

        if (activeSectionId) {
          const matched = items.find(
            (item) => item.url === `#${activeSectionId}`
          )
          if (matched) setActiveTab(matched.name)
        }
      },
      {
        // Sayfanın üst %20 - %80 aralığında görünen section aktif sayılır
        rootMargin: "-10% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items])

  const handleClick = (name: string) => {
    setActiveTab(name)
    // Tıklandıktan 1 saniye sonra scroll observer'ı tekrar aktif et
    clickedRef.current = true
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current)
    clickTimerRef.current = setTimeout(() => {
      clickedRef.current = false
    }, 1000)
  }

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-4 pointer-events-none",
        className,
      )}
    >
      <div className="pointer-events-auto flex items-center gap-1 bg-background/5 border border-border backdrop-blur-lg py-1 px-1 rounded-full shadow-lg">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => handleClick(item.name)}
              className={cn(
                "relative cursor-pointer text-xs font-semibold px-3 py-1.5 rounded-full transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={16} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-10 h-5 bg-primary/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-6 h-5 bg-primary/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-3 h-3 bg-primary/20 rounded-full blur-sm top-0 left-1.5" />
                  </div>
                </motion.div>
              )}
            </Link>
          )
        })}

        {/* CTA button inside navbar */}
        <CalButton className="btn-shimmer hidden sm:inline-flex items-center gap-1.5 ml-1 px-3 py-1.5 text-xs font-semibold rounded-full text-black gold-gradient-bg shrink-0 cursor-pointer">
          Görüşme Ayarla
          <ArrowRight className="w-3 h-3" />
        </CalButton>
      </div>
    </div>
  )
}
