"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"

type WhatsAppState =
  | "MODAL_HIDDEN"
  | "MODAL_PENDING_BLUR"
  | "FOCUSED_FALLBACK"
  | "NOMINAL_FOCUSED"
  | "OCCLUDED_HIDDEN"
  | "NOMINAL_VISIBLE"

interface Rect {
  left: number
  top: number
  right: number
  bottom: number
}

interface FallbackPos {
  top: number
  left: number
}

type CheckVisibilityElement = Element & {
  checkVisibility?: (options?: {
    checkOpacity?: boolean
    checkVisibilityCSS?: boolean
  }) => boolean
}

const BUTTON_SIZE = 56
const NOMINAL_OFFSET = 24
const COLLISION_PAD_ENTER = 6
const COLLISION_PAD_EXIT = 14
const FALLBACK_PAD = 4
const VIEWPORT_MARGIN = 8
const REAPPEAR_DELAY_MS = 100
const MODAL_RECHECK_DELAY_MS = 50
const SCROLL_TO_TOP_LABEL = "Retourner en haut de la page"
const INTERACTIVE_SELECTOR =
  'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [tabindex]:not([tabindex="-1"])'
const OVERFLOW_CLIP_RE = /(hidden|clip|auto|scroll)/

function expandRect(rect: Rect, pad: number): Rect {
  return {
    left: rect.left - pad,
    top: rect.top - pad,
    right: rect.right + pad,
    bottom: rect.bottom + pad,
  }
}

function rectsIntersect(a: Rect, b: Rect): boolean {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
}

function intersectionArea(a: Rect, b: Rect): number {
  const overlapW = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
  const overlapH = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
  return overlapW * overlapH
}

function hasActiveDomFocus(el: HTMLElement | null): boolean {
  if (!el) return false
  const active = document.activeElement
  return active === el || (active instanceof Node && el.contains(active))
}

function hasActiveModal(hostEl: HTMLElement | null): boolean {
  if (!document.body) return false

  const nativeDialogs = document.body.querySelectorAll("dialog[open]")
  for (let i = 0; i < nativeDialogs.length; i += 1) {
    const dlg = nativeDialogs[i]
    if (dlg.closest('[inert], [hidden], [aria-hidden="true"]')) continue
    if (window.getComputedStyle(dlg).display !== "none") {
      return true
    }
  }

  const hasRadixBackgroundSuppression =
    hostEl?.getAttribute("data-aria-hidden") === "true" ||
    Boolean(document.body.querySelector('[data-aria-hidden="true"]'))

  const ariaModals = document.body.querySelectorAll('[role="dialog"], [role="alertdialog"]')
  for (let i = 0; i < ariaModals.length; i += 1) {
    const modal = ariaModals[i]
    if (modal.closest('[inert], [hidden], [aria-hidden="true"]')) continue
    const cs = window.getComputedStyle(modal)
    if (cs.display === "none") continue

    const dataState = modal.getAttribute("data-state")
    if (dataState === "open") {
      return true
    }

    if (dataState === "closed") {
      if (hasRadixBackgroundSuppression) {
        return true
      }
      const isAnimatingExit =
        cs.visibility !== "hidden" &&
        cs.animationName !== "none" &&
        cs.animationPlayState !== "paused"
      if (isAnimatingExit) {
        const rect = modal.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          return true
        }
      }
      continue
    }

    if (isElementActuallyVisible(modal)) {
      return true
    }
  }

  return false
}

function isDisabledOrInertOrAriaHidden(el: Element): boolean {
  if (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") {
    return true
  }
  if (el.closest('[inert], [hidden], [aria-hidden="true"], .sr-only')) {
    return true
  }
  let current: Element | null = el
  while (current) {
    if ("inert" in current && (current as HTMLElement).inert === true) {
      return true
    }
    current = current.parentElement
  }
  return false
}

/**
 * Fallback manuel lorsque `Element.checkVisibility()` est indisponible ou lève une exception.
 * Ne prétend pas couvrir l'intégralité de la spécification native, mais gère `visibility`
 * héritée/rétablie, `display: none`, `opacity <= 0`, `hidden`, `inert` et `aria-hidden`.
 */
function isVisibleFallback(el: Element): boolean {
  try {
    const targetStyle = window.getComputedStyle(el)
    if (targetStyle.visibility === "hidden" || targetStyle.visibility === "collapse") {
      return false
    }

    let current: Element | null = el
    while (current) {
      if (
        current.hasAttribute("hidden") ||
        current.hasAttribute("inert") ||
        current.getAttribute("aria-hidden") === "true" ||
        ("inert" in current && (current as HTMLElement).inert === true)
      ) {
        return false
      }

      const cs = current === el ? targetStyle : window.getComputedStyle(current)
      if (cs.display === "none") {
        return false
      }

      const opacity = Number.parseFloat(cs.opacity)
      if (!Number.isNaN(opacity) && opacity <= 0) {
        return false
      }

      current = current.parentElement
    }

    return true
  } catch {
    return false
  }
}

function isElementActuallyVisible(el: Element): boolean {
  const candidate = el as CheckVisibilityElement
  if (typeof candidate.checkVisibility === "function") {
    try {
      const visible = candidate.checkVisibility({
        checkOpacity: true,
        checkVisibilityCSS: true,
      })
      if (typeof visible === "boolean") {
        return visible
      }
    } catch {
      // Repli vers la vérification manuelle des ancêtres en cas d'exception
    }
  }

  return isVisibleFallback(el)
}

function getEffectiveClippedRect(el: Element, raw: DOMRect): Rect | null {
  let left = raw.left
  let top = raw.top
  let right = raw.right
  let bottom = raw.bottom

  try {
    let current = el.parentElement
    while (current && current !== document.documentElement) {
      const cs = window.getComputedStyle(current)
      const overflowCombined = `${cs.overflow} ${cs.overflowX} ${cs.overflowY}`
      const isBody = current === document.body
      const shouldClip = isBody
        ? /(hidden|clip)/.test(overflowCombined)
        : OVERFLOW_CLIP_RE.test(overflowCombined)

      if (shouldClip) {
        const cr = current.getBoundingClientRect()
        left = Math.max(left, cr.left)
        top = Math.max(top, cr.top)
        right = Math.min(right, cr.right)
        bottom = Math.min(bottom, cr.bottom)
        if (right - left < 2 || bottom - top < 2) {
          return null
        }
      }

      current = current.parentElement
    }
  } catch {
    return null
  }

  return { left, top, right, bottom }
}

function scanInteractiveCollisions(
  whatsappEl: HTMLElement | null,
  waZone: Rect,
  vw: number,
  vh: number,
  collectAllVisible: boolean
): { occluding: boolean; visibleRects: Rect[] } {
  const visibleRects: Rect[] = []
  let occluding = false

  if (!document.body) {
    return { occluding: false, visibleRects }
  }

  const viewportRect: Rect = { left: 0, top: 0, right: vw, bottom: vh }
  const nodes = document.body.querySelectorAll(INTERACTIVE_SELECTOR)

  for (let i = 0; i < nodes.length; i += 1) {
    const el = nodes[i]
    if (whatsappEl?.contains(el)) continue
    if (el.closest("header")) continue
    if (el.getAttribute("aria-label") === SCROLL_TO_TOP_LABEL) continue
    if (isDisabledOrInertOrAriaHidden(el)) continue

    const raw = el.getBoundingClientRect()
    if (raw.width < 2 || raw.height < 2) continue

    const hitsWa = rectsIntersect(raw, waZone)
    if (!collectAllVisible && !hitsWa) continue
    if (collectAllVisible && !hitsWa && !rectsIntersect(raw, viewportRect)) continue

    if (!isElementActuallyVisible(el)) continue

    const clipped = getEffectiveClippedRect(el, raw)
    if (!clipped) continue

    if (rectsIntersect(clipped, waZone)) {
      occluding = true
      if (!collectAllVisible) {
        return { occluding: true, visibleRects }
      }
    }

    if (collectAllVisible && rectsIntersect(clipped, viewportRect)) {
      visibleRects.push(clipped)
    }
  }

  return { occluding, visibleRects }
}

function computeFallbackPosition(
  vw: number,
  vh: number,
  visibleRects: Rect[],
  headerRect: Rect | null,
  scrollToTopRect: Rect | null
): FallbackPos {
  const headerBottom = headerRect && headerRect.bottom > 0 ? Math.ceil(headerRect.bottom) : 0
  const maxLeft = Math.max(VIEWPORT_MARGIN, vw - BUTTON_SIZE - VIEWPORT_MARGIN)
  const rawMaxTop = Math.max(VIEWPORT_MARGIN, vh - BUTTON_SIZE - VIEWPORT_MARGIN)
  const minTop = Math.min(Math.max(VIEWPORT_MARGIN, headerBottom + 8), rawMaxTop)
  const maxTop = Math.max(minTop, rawMaxTop)

  const clampSlot = (left: number, top: number): FallbackPos => ({
    left: Math.round(Math.max(VIEWPORT_MARGIN, Math.min(maxLeft, left))),
    top: Math.round(Math.max(minTop, Math.min(maxTop, top))),
  })

  const scrollSafeBottom = scrollToTopRect
    ? Math.min(scrollToTopRect.top - BUTTON_SIZE - 12, vh - BUTTON_SIZE - 160)
    : vh - BUTTON_SIZE - 160

  const candidates: FallbackPos[] = [
    clampSlot(NOMINAL_OFFSET, vh - BUTTON_SIZE - NOMINAL_OFFSET),
    clampSlot(vw - BUTTON_SIZE - NOMINAL_OFFSET, scrollSafeBottom),
    clampSlot(vw - BUTTON_SIZE - NOMINAL_OFFSET, headerBottom + 12),
    clampSlot(NOMINAL_OFFSET, headerBottom + 12),
  ]

  let bestSlot = candidates[0]
  let bestPenalty = Number.POSITIVE_INFINITY

  for (const slot of candidates) {
    const slotRect: Rect = {
      left: slot.left,
      top: slot.top,
      right: slot.left + BUTTON_SIZE,
      bottom: slot.top + BUTTON_SIZE,
    }

    let penalty = 0
    if (headerRect) {
      penalty += intersectionArea(slotRect, expandRect(headerRect, FALLBACK_PAD))
    }
    if (scrollToTopRect) {
      penalty += intersectionArea(slotRect, expandRect(scrollToTopRect, FALLBACK_PAD))
    }
    for (const rect of visibleRects) {
      penalty += intersectionArea(slotRect, expandRect(rect, FALLBACK_PAD))
    }

    if (penalty === 0) {
      return slot
    }
    if (penalty < bestPenalty) {
      bestPenalty = penalty
      bestSlot = slot
    }
  }

  return bestSlot
}

export default function WhatsAppFloat() {
  const hostRef = useRef<HTMLDivElement>(null)
  const whatsappRef = useRef<HTMLAnchorElement>(null)
  const isMountedRef = useRef(false)
  const rafIdRef = useRef<number | null>(null)
  const reappearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const modalCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const modalRetryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const uiStateRef = useRef<WhatsAppState>("OCCLUDED_HIDDEN")
  const isModalOpenRef = useRef(false)
  const isOccludingRef = useRef(true)
  const isFocusedRef = useRef(false)
  const fallbackPosRef = useRef<FallbackPos | null>(null)
  const evaluateRef = useRef<(allowImmediateReappear?: boolean) => void>(() => {})

  const [hasInitialEvaluation, setHasInitialEvaluation] = useState(false)
  const [uiState, setUiState] = useState<WhatsAppState>("OCCLUDED_HIDDEN")
  const [fallbackPos, setFallbackPos] = useState<FallbackPos | null>(null)

  const syncPresentation = useCallback(
    (nextState: WhatsAppState, nextFallback: FallbackPos | null) => {
      if (!isMountedRef.current) return

      uiStateRef.current = nextState
      fallbackPosRef.current = nextFallback

      setHasInitialEvaluation((prev) => (prev ? prev : true))
      setUiState((prev) => (prev === nextState ? prev : nextState))
      setFallbackPos((prev) => {
        if (prev === null && nextFallback === null) return prev
        if (
          prev &&
          nextFallback &&
          prev.top === nextFallback.top &&
          prev.left === nextFallback.left
        ) {
          return prev
        }
        return nextFallback
      })
    },
    []
  )

  const clearReappearTimer = useCallback(() => {
    if (reappearTimerRef.current !== null) {
      clearTimeout(reappearTimerRef.current)
      reappearTimerRef.current = null
    }
  }, [])

  const clearModalTimers = useCallback(() => {
    if (modalCloseTimerRef.current !== null) {
      clearTimeout(modalCloseTimerRef.current)
      modalCloseTimerRef.current = null
    }
    if (modalRetryTimerRef.current !== null) {
      clearTimeout(modalRetryTimerRef.current)
      modalRetryTimerRef.current = null
    }
  }, [])

  const scheduleCheck = useCallback(() => {
    if (!isMountedRef.current || rafIdRef.current !== null) return
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null
      if (!isMountedRef.current) return
      evaluateRef.current(false)
    })
  }, [])

  const evaluateState = useCallback(
    (allowImmediateReappear = false) => {
      if (!isMountedRef.current) return

      const el = whatsappRef.current
      const modalOpen = hasActiveModal(hostRef.current)
      const domFocused = hasActiveDomFocus(el)
      isFocusedRef.current = domFocused

      if (modalOpen) {
        isModalOpenRef.current = true
        clearReappearTimer()
        if (modalCloseTimerRef.current !== null) {
          clearTimeout(modalCloseTimerRef.current)
          modalCloseTimerRef.current = null
        }

        if (domFocused) {
          syncPresentation("MODAL_PENDING_BLUR", null)
          if (modalRetryTimerRef.current === null) {
            modalRetryTimerRef.current = setTimeout(() => {
              modalRetryTimerRef.current = null
              if (!isMountedRef.current) return
              scheduleCheck()
            }, MODAL_RECHECK_DELAY_MS)
          }
          return
        }

        if (modalRetryTimerRef.current !== null) {
          clearTimeout(modalRetryTimerRef.current)
          modalRetryTimerRef.current = null
        }
        isOccludingRef.current = false
        syncPresentation("MODAL_HIDDEN", null)
        return
      }

      const wasModalOpen = isModalOpenRef.current
      isModalOpenRef.current = false
      if (modalRetryTimerRef.current !== null) {
        clearTimeout(modalRetryTimerRef.current)
        modalRetryTimerRef.current = null
      }

      if (wasModalOpen && modalCloseTimerRef.current === null) {
        modalCloseTimerRef.current = setTimeout(() => {
          modalCloseTimerRef.current = null
          if (!isMountedRef.current) return
          scheduleCheck()
        }, 0)
      }

      const vw = document.documentElement.clientWidth || window.innerWidth
      const vvHeight = window.visualViewport?.height ?? window.innerHeight
      const vh = Math.min(window.innerHeight, vvHeight)

      const nominalRect: Rect = {
        left: vw - NOMINAL_OFFSET - BUTTON_SIZE,
        top: vh - NOMINAL_OFFSET - BUTTON_SIZE,
        right: vw - NOMINAL_OFFSET,
        bottom: vh - NOMINAL_OFFSET,
      }
      const pad = isOccludingRef.current ? COLLISION_PAD_EXIT : COLLISION_PAD_ENTER
      const waZone = expandRect(nominalRect, pad)

      const { occluding, visibleRects } = scanInteractiveCollisions(
        el,
        waZone,
        vw,
        vh,
        domFocused
      )

      if (domFocused) {
        clearReappearTimer()
        if (occluding) {
          isOccludingRef.current = true
          const headerEl = document.querySelector("header")
          const scrollToTopEl = document.querySelector(
            `button[aria-label="${SCROLL_TO_TOP_LABEL}"]`
          )
          const headerRect = headerEl ? headerEl.getBoundingClientRect() : null
          const scrollRect = scrollToTopEl ? scrollToTopEl.getBoundingClientRect() : null
          const nextSlot = computeFallbackPosition(
            vw,
            vh,
            visibleRects,
            headerRect
              ? {
                  left: headerRect.left,
                  top: headerRect.top,
                  right: headerRect.right,
                  bottom: headerRect.bottom,
                }
              : null,
            scrollRect && scrollRect.width > 0 && scrollRect.height > 0
              ? {
                  left: scrollRect.left,
                  top: scrollRect.top,
                  right: scrollRect.right,
                  bottom: scrollRect.bottom,
                }
              : null
          )
          syncPresentation("FOCUSED_FALLBACK", nextSlot)
          return
        }

        isOccludingRef.current = false
        syncPresentation("NOMINAL_FOCUSED", null)
        return
      }

      if (occluding) {
        clearReappearTimer()
        isOccludingRef.current = true
        syncPresentation("OCCLUDED_HIDDEN", null)
        return
      }

      if (
        uiStateRef.current === "OCCLUDED_HIDDEN" &&
        isOccludingRef.current &&
        !allowImmediateReappear
      ) {
        if (reappearTimerRef.current === null) {
          reappearTimerRef.current = setTimeout(() => {
            reappearTimerRef.current = null
            if (!isMountedRef.current) return
            evaluateRef.current(true)
          }, REAPPEAR_DELAY_MS)
        }
        return
      }

      clearReappearTimer()
      isOccludingRef.current = false
      syncPresentation("NOMINAL_VISIBLE", null)
    },
    [clearReappearTimer, scheduleCheck, syncPresentation]
  )

  evaluateRef.current = evaluateState

  useEffect(() => {
    let cancelled = false
    isMountedRef.current = true
    evaluateRef.current(true)

    document.fonts?.ready
      ?.then(() => {
        if (!cancelled && isMountedRef.current) {
          scheduleCheck()
        }
      })
      .catch(() => {})

    const onToggleOrFocus = () => scheduleCheck()
    const onImgLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) {
        scheduleCheck()
      }
    }

    window.addEventListener("scroll", scheduleCheck, { passive: true })
    window.addEventListener("resize", scheduleCheck, { passive: true })
    window.visualViewport?.addEventListener("resize", scheduleCheck, { passive: true })
    window.visualViewport?.addEventListener("scroll", scheduleCheck, { passive: true })

    document.addEventListener("scroll", scheduleCheck, { capture: true, passive: true })
    document.addEventListener("toggle", onToggleOrFocus, true)
    document.addEventListener("load", onImgLoad, true)
    document.addEventListener("focusin", onToggleOrFocus)
    document.addEventListener("focusout", onToggleOrFocus)

    const mutationObserver = new MutationObserver((mutations) => {
      const headerEl = document.querySelector("header")
      const hostEl = hostRef.current
      const whatsappEl = whatsappRef.current

      const hasRelevantMutation = mutations.some((mutation) => {
        const targetEl =
          mutation.target instanceof Element
            ? mutation.target
            : mutation.target.parentElement
        if (!targetEl) return false
        if (hostEl?.contains(targetEl) || whatsappEl?.contains(targetEl)) return false
        if (headerEl?.contains(targetEl)) return false
        if (targetEl.getAttribute("aria-label") === SCROLL_TO_TOP_LABEL) return false

        if (mutation.type === "childList") {
          const added = Array.from(mutation.addedNodes).some((n) => n instanceof Element)
          const removed = Array.from(mutation.removedNodes).some((n) => n instanceof Element)
          return added || removed
        }

        return true
      })

      if (hasRelevantMutation) {
        scheduleCheck()
      }
    })

    if (document.body) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "open",
          "hidden",
          "inert",
          "disabled",
          "aria-hidden",
          "aria-expanded",
          "data-state",
          "style",
          "class",
        ],
      })
    }

    const resizeObserver =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => scheduleCheck())
        : null

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body)
    }

    return () => {
      cancelled = true
      isMountedRef.current = false
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      clearReappearTimer()
      clearModalTimers()

      window.removeEventListener("scroll", scheduleCheck)
      window.removeEventListener("resize", scheduleCheck)
      window.visualViewport?.removeEventListener("resize", scheduleCheck)
      window.visualViewport?.removeEventListener("scroll", scheduleCheck)

      document.removeEventListener("scroll", scheduleCheck, true)
      document.removeEventListener("toggle", onToggleOrFocus, true)
      document.removeEventListener("load", onImgLoad, true)
      document.removeEventListener("focusin", onToggleOrFocus)
      document.removeEventListener("focusout", onToggleOrFocus)

      mutationObserver.disconnect()
      resizeObserver?.disconnect()
    }
  }, [clearModalTimers, clearReappearTimer, scheduleCheck])

  const handleFocus = useCallback(() => {
    if (!isMountedRef.current) return
    isFocusedRef.current = true
    evaluateRef.current(true)
  }, [])

  const handleBlur = useCallback(() => {
    if (!isMountedRef.current) return
    isFocusedRef.current = false
    fallbackPosRef.current = null
    setFallbackPos(null)
    scheduleCheck()
  }, [scheduleCheck])

  const isHidden = !hasInitialEvaluation || uiState === "MODAL_HIDDEN" || uiState === "OCCLUDED_HIDDEN"
  const isBehindModal = uiState === "MODAL_HIDDEN" || uiState === "MODAL_PENDING_BLUR"
  const isLeftSideFallback =
    fallbackPos !== null &&
    typeof window !== "undefined" &&
    fallbackPos.left < (document.documentElement.clientWidth || window.innerWidth) / 2

  return (
    <div ref={hostRef} className="contents">
      <Link
        ref={whatsappRef}
        href="https://wa.me/33753120793?text=Bonjour%2C%20je%20souhaite%20faire%20enl%C3%A8ver%20mon%20%C3%A9pave%20gratuitement."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter GH Épaviste sur WhatsApp"
        aria-hidden={isHidden ? "true" : undefined}
        tabIndex={isHidden ? -1 : undefined}
        data-wa-state={uiState}
        data-wa-evaluated={hasInitialEvaluation ? "true" : "false"}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={
          fallbackPos
            ? { top: `${fallbackPos.top}px`, left: `${fallbackPos.left}px` }
            : undefined
        }
        className={[
          "fixed",
          fallbackPos ? "" : "bottom-6 right-6",
          isBehindModal ? "z-40" : "z-50",
          "group flex items-center justify-center w-14 h-14 rounded-full",
          "transition-[opacity,visibility] duration-150 motion-reduce:transition-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2",
          isHidden
            ? "opacity-0 invisible pointer-events-none"
            : "opacity-100 visible pointer-events-auto",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Tooltip */}
        <span
          className={[
            "hidden sm:flex absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100",
            "transition-all duration-300 motion-reduce:transition-none",
            "bg-black text-white text-sm font-medium px-3 py-2 rounded-lg shadow-lg whitespace-nowrap pointer-events-none",
            isLeftSideFallback
              ? "left-full ml-3 -translate-x-2 group-hover:translate-x-0"
              : "right-full mr-3 translate-x-2 group-hover:translate-x-0",
          ].join(" ")}
        >
          Nous contacter sur WhatsApp
        </span>

        {/* Bouton principal */}
        <span className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-2xl hover:bg-[#1ebe5d] transition-all duration-300 motion-reduce:transition-none hover:scale-110 motion-reduce:hover:scale-100">
          {/* Pulse animation */}
          <span className="absolute w-full h-full rounded-full bg-[#25D366] animate-ping motion-reduce:animate-none opacity-30"></span>
          {/* Icône WhatsApp SVG */}
          <svg
            className="w-7 h-7 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>
      </Link>
    </div>
  )
}
