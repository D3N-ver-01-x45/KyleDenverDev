import { useEffect, useRef } from 'react'

// Profile photo with two faces:
//  • "ink" — a halftone, comic-style version made automatically from your photo, in your theme colors
//  • "photo" — the real you
// Hover (or tap on phones) and it dissolves tile by tile from ink to photo, and back when you leave.
// Want a hand-drawn version instead? Set `art` to its path and it's used in place of the auto ink.
const TILES = 9 // 9×9 tiles
const SPREAD = 520 // ms for all tiles to finish
const BLANK = 90 // ms each tile stays blank mid-swap
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
function toRgb(v) {
  const s = v.trim()
  if (s.startsWith('#')) {
    const h = s.length === 4 ? [...s.slice(1)].map((c) => c + c).join('') : s.slice(1, 7)
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
  }
  return (s.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number)
}
const theme = () => {
  const cs = getComputedStyle(document.documentElement)
  const bg = toRgb(cs.getPropertyValue('--c-bg'))
  const fg = toRgb(cs.getPropertyValue('--c-ink'))
  const lum = (c) => c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114
  // ink is always the darker of text/background, so the face reads in light and dark mode
  return { ink: lum(bg) < lum(fg) ? bg : fg, paper: toRgb(cs.getPropertyValue('--c-accent')), blank: cs.getPropertyValue('--c-surface').trim() }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

// Square "cover" crop, faces kept a little high
function drawCover(ctx, img, size) {
  const s = Math.min(img.naturalWidth, img.naturalHeight)
  ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 4, s, s, 0, 0, size, size)
}

// Halftone ink version: grayscale → contrast → ordered dither, in two theme colors
function makeInk(img, size) {
  const dot = Math.max(1, Math.round(size / 150)) // dot size scales with the avatar
  const n = Math.round(size / dot)
  const c = document.createElement('canvas')
  c.width = c.height = n
  const ctx = c.getContext('2d', { willReadFrequently: true })
  drawCover(ctx, img, n)
  const d = ctx.getImageData(0, 0, n, n)
  const { ink, paper } = theme()
  const g = new Float32Array(n * n)
  for (let i = 0; i < n * n; i++) g[i] = (0.299 * d.data[i * 4] + 0.587 * d.data[i * 4 + 1] + 0.114 * d.data[i * 4 + 2]) / 255
  const at = (x, y) => g[Math.min(n - 1, Math.max(0, y)) * n + Math.min(n - 1, Math.max(0, x))]
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      // edges (Sobel) become ink lines, like a comic drawing
      const gx = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1)
      const gy = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1)
      const edge = Math.min(1, Math.hypot(gx, gy) * 1.1)
      let l = Math.pow(Math.min(1, Math.max(0, (g[y * n + x] - 0.08) / 0.8)), 0.85)
      l = Math.max(0, l - edge * 0.9)
      const col = l > BAYER[(y % 4) * 4 + (x % 4)] ? paper : ink
      const i = (y * n + x) * 4
      d.data[i] = col[0]
      d.data[i + 1] = col[1]
      d.data[i + 2] = col[2]
    }
  ctx.putImageData(d, 0, 0)
  const out = document.createElement('canvas')
  out.width = out.height = size
  const octx = out.getContext('2d')
  octx.imageSmoothingEnabled = false
  octx.drawImage(c, 0, 0, size, size)
  return out
}

export default function PixelAvatar({ src, art, alt, className = '', onError }) {
  const canvasRef = useRef(null)
  const errRef = useRef(onError)
  useEffect(() => {
    errRef.current = onError
  }, [onError])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let alive = true
    let raf = 0
    let size = 0
    let photo = null
    let artImg = null
    let inkCanvas = null
    let photoCanvas = null
    let showing = 'ink' // what the tiles are heading to
    // per tile: when it goes blank, when it shows the new face
    const tiles = Array.from({ length: TILES * TILES }, () => ({ from: 'blank', to: 'ink', at: Infinity }))

    const build = () => {
      if (!photo || !size) return
      photoCanvas = document.createElement('canvas')
      photoCanvas.width = photoCanvas.height = size
      drawCover(photoCanvas.getContext('2d'), photo, size)
      if (artImg) {
        inkCanvas = document.createElement('canvas')
        inkCanvas.width = inkCanvas.height = size
        drawCover(inkCanvas.getContext('2d'), artImg, size)
      } else inkCanvas = makeInk(photo, size)
    }

    const draw = (now) => {
      const t = size / TILES
      let busy = false
      ctx.fillStyle = theme().blank || '#000'
      ctx.fillRect(0, 0, size, size)
      tiles.forEach((tile, i) => {
        const x = Math.floor((i % TILES) * t)
        const y = Math.floor(Math.floor(i / TILES) * t)
        const w = Math.ceil(t) + 1
        let face = tile.from
        if (now >= tile.at + BLANK) face = tile.to
        else if (now >= tile.at) face = 'blank'
        if (now < tile.at + BLANK) busy = true
        const src = face === 'ink' ? inkCanvas : face === 'photo' ? photoCanvas : null
        if (src) ctx.drawImage(src, x, y, w, w, x, y, w, w)
      })
      raf = busy ? requestAnimationFrame(draw) : 0
    }

    const go = (target, instant = false) => {
      if (!inkCanvas) return
      showing = target
      const now = performance.now()
      const order = tiles.map((_, i) => i).sort(() => Math.random() - 0.5)
      order.forEach((idx, k) => {
        const tile = tiles[idx]
        // finish whatever it was doing, then head to the new face
        tile.from = now >= tile.at + BLANK ? tile.to : tile.from
        tile.to = target
        tile.at = instant ? -1e9 : now + (k / order.length) * SPREAD
      })
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const next = Math.round(canvas.clientWidth * dpr)
      if (!next || next === size) return
      size = canvas.width = canvas.height = next
      build()
      go(showing, true)
    }

    // First view: tiles pop in from blank to ink
    let booted = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && inkCanvas && !booted) {
          booted = true
          go('ink', reduceMotion())
        }
      },
      { threshold: 0.3 },
    )

    Promise.all([loadImage(src), art ? loadImage(art).catch(() => null) : null])
      .then(([p, a]) => {
        if (!alive) return
        photo = p
        artImg = a
        resize()
        build()
        io.observe(canvas)
      })
      .catch(() => errRef.current?.())

    const enter = (e) => e.pointerType !== 'touch' && go('photo', reduceMotion())
    const leave = (e) => e.pointerType !== 'touch' && go('ink', reduceMotion())
    const tap = (e) => {
      if (e.pointerType === 'touch') go(showing === 'ink' ? 'photo' : 'ink', reduceMotion())
    }
    canvas.addEventListener('pointerenter', enter)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointerup', tap)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    // Theme or Dev/Life flip changes the ink colors
    const mo = new MutationObserver(() => {
      if (!photo || artImg) return
      inkCanvas = makeInk(photo, size)
      go(showing, true)
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-side'] })

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      canvas.removeEventListener('pointerenter', enter)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointerup', tap)
    }
  }, [src, art])

  return <canvas ref={canvasRef} role="img" aria-label={alt} title="Hover or tap me" className={`${className} cursor-pointer bg-surface`} />
}
