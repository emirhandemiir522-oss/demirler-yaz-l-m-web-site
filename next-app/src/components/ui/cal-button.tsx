"use client"
import { getCalApi } from "@calcom/embed-react"
import { useEffect } from "react"

interface CalButtonProps {
  children: React.ReactNode
  className?: string
}

// Cal.com'un sayfaya inject ettiği "Cal.com" branding elementini gizle
function hideCalBranding() {
  document.querySelectorAll<HTMLElement>("*").forEach((el) => {
    // Sadece text içeren (child elementi olmayan) elementleri hedef al
    if (
      el.children.length === 0 &&
      el.textContent?.trim() === "Cal.com"
    ) {
      const target = el.closest("a") ?? el.closest("div") ?? el
      ;(target as HTMLElement).style.setProperty("display", "none", "important")
    }

    // href'te cal.com geçen ve içinde sadece "Cal.com" yazan linkleri gizle
    if (
      el.tagName === "A" &&
      (el as HTMLAnchorElement).href?.includes("cal.com") &&
      !el.hasAttribute("data-cal-link") &&
      el.textContent?.trim() === "Cal.com"
    ) {
      el.style.setProperty("display", "none", "important")
    }
  })
}

export function CalButton({ children, className }: CalButtonProps) {
  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace: "15min" })
      cal("ui", {
        styles: { branding: { brandColor: "#C9A84C" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      })
    })()

    // İlk çalıştır
    hideCalBranding()

    // DOM değişimlerini izle — Cal.com sonradan inject ederse yakala
    const observer = new MutationObserver(() => {
      hideCalBranding()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])

  return (
    <button
      data-cal-namespace="15min"
      data-cal-link="demirleryazilim/15min"
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {children}
    </button>
  )
}
