import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
} from 'lucide-react';
import {
  CERTIFICATES,
  CERT_FILTERS,
  CertFilterCategory,
  CertificateRecord,
} from '../../data/portfolioData';
import { useMagic } from '../../context/MagicContext';

function DynamicCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return <span ref={ref}>{val}</span>;
}

/** Framed live preview of the ORIGINAL uploaded certificate (never recreated or cropped!) */
function OriginalCertPreview({ cert }: { cert: CertificateRecord }) {
  const [imgError, setImgError] = useState(false);

  if (cert.fileType === 'image' && !imgError) {
    return (
      <div className="relative w-full aspect-[4/3] bg-charcoal/5 rounded-lg overflow-hidden border border-gold/45 flex items-center justify-center p-1.5">
        <img
          src={cert.fileUrl}
          alt={cert.title}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-[4px]"
        />
      </div>
    );
  }

  // Lightweight instant-loading card preview for original PDFs (avoids mounting 11 heavy PDFium
  // renderers simultaneously on scroll). The full original PDF loads on-demand inside the viewer!
  if (cert.fileType === 'pdf') {
    return (
      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-gold/55 bg-gradient-to-br from-navy via-navy-deep to-navy-light flex flex-col items-center justify-center p-4 text-center text-ivory">
        <div className="pointer-events-none absolute inset-2 rounded border border-gold/25" />
        <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/60 flex items-center justify-center mb-2.5 shadow-gold-sm">
          <FileText className="w-6 h-6 text-gold-light" />
        </div>
        <span className="font-display text-[11px] uppercase tracking-[0.2em] text-gold-light font-semibold">
          Official PDF Certificate
        </span>
        <span className="text-[11px] text-ivory/75 mt-1 line-clamp-1 max-w-[90%]">
          {cert.issuer}
        </span>
        {cert.scoreNote && (
          <span className="mt-2 px-2.5 py-0.5 rounded-full bg-emerald-royal/85 border border-gold/40 text-[10px] font-mono text-ivory">
            {cert.scoreNote}
          </span>
        )}
        <span className="pointer-events-none absolute top-2 right-2 px-2 py-0.5 rounded bg-burgundy/90 text-gold-light border border-gold/50 text-[9px] font-mono uppercase tracking-wider">
          PDF
        </span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] bg-ivory/80 rounded-lg border border-gold/45 flex flex-col items-center justify-center p-4 text-center text-navy">
      <Award className="w-10 h-10 text-gold-dark mb-2" />
      <p className="font-display text-xs uppercase tracking-wider">Original Preview Unavailable</p>
    </div>
  );
}

/** Individual royal framed card with 3D mouse tilt & cursor-following golden reflection */
function RoyalCertCard({
  cert,
  index,
  onOpen,
}: {
  cert: CertificateRecord;
  index: number;
  onOpen: (c: CertificateRecord) => void;
}) {
  const { reducedMotion } = useMagic();
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50, hovering: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      x: -(py - 0.5) * 9,
      y: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.28) }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0, gx: 50, gy: 50, hovering: false })}
      className="h-full"
    >
      <motion.article
        animate={reducedMotion ? undefined : { rotateX: tilt.x, rotateY: tilt.y, scale: tilt.hovering ? 1.02 : 1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 20 }}
        className="group relative h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-gold via-gold/40 to-gold-dark shadow-[0_18px_45px_-18px_rgba(0,0,0,0.6)]"
      >
        <div className="relative h-full rounded-[15px] bg-ivory text-charcoal p-4 sm:p-5 flex flex-col overflow-hidden">
          {/* Cursor-following golden reflection */}
          {tilt.hovering && !reducedMotion && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200,167,94,0.22), transparent 60%)`,
              }}
            />
          )}

          {/* Filigree corner brackets */}
          <div className="pointer-events-none absolute top-1.5 left-1.5 w-4 h-4 border-t border-l border-gold" />
          <div className="pointer-events-none absolute top-1.5 right-1.5 w-4 h-4 border-t border-r border-gold" />
          <div className="pointer-events-none absolute bottom-1.5 left-1.5 w-4 h-4 border-b border-l border-gold" />
          <div className="pointer-events-none absolute bottom-1.5 right-1.5 w-4 h-4 border-b border-r border-gold" />

          {/* Header badges */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-display font-bold tracking-[0.14em] uppercase bg-navy text-gold-light">
              {cert.primaryCategory}
            </span>
            <span className="font-mono text-[10px] text-burgundy font-medium shrink-0">
              {cert.date}
            </span>
          </div>

          {/* Original Certificate Preview */}
          <button
            type="button"
            onClick={() => onOpen(cert)}
            className="text-left w-full focus:outline-none focus:ring-2 focus:ring-gold rounded-lg"
            aria-label={`View certificate: ${cert.title}`}
          >
            <OriginalCertPreview cert={cert} />
          </button>

          {/* Details */}
          <div className="mt-4 flex-1 flex flex-col">
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span
                className={`text-[10px] font-display font-bold tracking-[0.14em] uppercase px-2 py-0.5 rounded ${
                  cert.achievement.includes('I Prize') || cert.achievement.includes('II Prize')
                    ? 'bg-burgundy text-gold-light'
                    : cert.scoreNote
                    ? 'bg-emerald-royal text-ivory'
                    : 'bg-gold/20 text-navy border border-gold/45'
                }`}
              >
                {cert.achievement}
              </span>
            </div>

            <h3 className="font-display text-base font-bold text-navy leading-snug">
              {cert.title}
            </h3>
            <p className="text-xs font-semibold text-burgundy mt-1">{cert.issuer}</p>
            {cert.department && (
              <p className="text-[11px] text-charcoal/70 mt-0.5">{cert.department}</p>
            )}
            {cert.paperTitle && (
              <p className="text-[11px] italic text-emerald-royal font-medium mt-1">
                Paper: “{cert.paperTitle}”
              </p>
            )}

            <div className="mt-auto pt-4 flex flex-wrap items-center gap-2 border-t border-gold/30">
              <button
                type="button"
                onClick={() => onOpen(cert)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-navy hover:bg-burgundy text-gold-light text-[11px] font-display font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                View Certificate
              </button>
              <a
                href={cert.fileUrl}
                download
                title="Download original file"
                className="p-2 rounded-lg border border-gold/60 text-navy hover:bg-gold hover:text-navy transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
              </a>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Verify credential online"
                  className="p-2 rounded-lg border border-emerald-royal/50 text-emerald-royal hover:bg-emerald-royal hover:text-ivory transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function CertificateGallery() {
  const { triggerCertificateOpenFX, setCertViewerOpen, reducedMotion } = useMagic();
  const [activeFilter, setActiveFilter] = useState<CertFilterCategory>('All Certificates');
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);

  // Dynamically computed statistics from strictly verified, unique records (no duplicates!)
  const stats = useMemo(
    () => ({
      total: CERTIFICATES.length,
      courses: CERTIFICATES.filter((c) => c.statType === 'course').length,
      competitions: CERTIFICATES.filter((c) => c.statType === 'competition').length,
      workshops: CERTIFICATES.filter((c) => c.statType === 'workshop').length,
      participation: CERTIFICATES.filter((c) => c.statType === 'participation').length,
    }),
    []
  );

  const featuredWinner = useMemo(
    () => CERTIFICATES.find((c) => c.featuredWinner)!,
    []
  );

  const filteredCerts = useMemo(() => {
    const list =
      activeFilter === 'All Certificates'
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.categories.includes(activeFilter));
    return list;
  }, [activeFilter]);

  const regularCards = useMemo(
    () =>
      activeFilter === 'All Certificates'
        ? filteredCerts.filter((c) => !c.featuredWinner)
        : filteredCerts,
    [filteredCerts, activeFilter]
  );

  const activeCert = viewerIndex !== null ? filteredCerts[viewerIndex] : null;

  const openViewer = (cert: CertificateRecord) => {
    const idx = filteredCerts.findIndex((c) => c.id === cert.id);
    setViewerIndex(idx >= 0 ? idx : 0);
    setZoom(1);
    setCertViewerOpen(true);
    triggerCertificateOpenFX(Boolean(cert.featuredWinner));
  };

  const closeViewer = () => {
    setViewerIndex(null);
    setZoom(1);
    setCertViewerOpen(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const goPrev = () => {
    if (viewerIndex === null) return;
    const nextIdx = (viewerIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setViewerIndex(nextIdx);
    setZoom(1);
    triggerCertificateOpenFX(Boolean(filteredCerts[nextIdx].featuredWinner));
  };

  const goNext = () => {
    if (viewerIndex === null) return;
    const nextIdx = (viewerIndex + 1) % filteredCerts.length;
    setViewerIndex(nextIdx);
    setZoom(1);
    triggerCertificateOpenFX(Boolean(filteredCerts[nextIdx].featuredWinner));
  };

  const toggleFullscreen = () => {
    if (!viewerRef.current) return;
    if (!document.fullscreenElement) {
      viewerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight, +, -, 0
  useEffect(() => {
    if (viewerIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)));
      else if (e.key === '-') setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)));
      else if (e.key === '0') setZoom(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Mobile pinch-to-zoom handler
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchStartRef.current = { dist, zoom };
    }
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = dist / pinchStartRef.current.dist;
      setZoom(Math.min(3, Math.max(0.6, +(pinchStartRef.current.zoom * scale).toFixed(2))));
    }
  };

  return (
    <section
      id="certificates"
      className="relative navy-chamber text-ivory py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle floating archive ambience */}
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gold/10 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Royal Archive Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="font-display text-xs tracking-[0.3em] uppercase text-gold font-semibold mb-3">
            Royal Achievement Archive
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-gold-foil tracking-[0.03em]">
            MY ACHIEVEMENTS &amp; CERTIFICATIONS
          </h2>
          <div className="royal-divider mt-5 max-w-sm mx-auto">
            <Trophy className="w-4 h-4 text-gold shrink-0" />
          </div>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-ivory/88">
            “Every milestone represents curiosity, dedication, and continuous learning.”
          </p>
        </motion.div>

        {/* Dynamic Verified Statistics (Computed strictly from unique records) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-12">
          {[
            { label: 'Total Certificates', value: stats.total, accent: 'border-gold text-gold-light' },
            { label: 'Courses Completed', value: stats.courses, accent: 'border-emerald-light/70 text-ivory' },
            { label: 'Competition & Paper', value: stats.competitions, accent: 'border-burgundy-light/80 text-gold-light' },
            { label: 'Workshops & Webinars', value: stats.workshops, accent: 'border-gold/55 text-ivory' },
            { label: 'Participation Records', value: stats.participation, accent: 'border-emerald-light/55 text-gold-light' },
          ].map((s) => (
            <div
              key={s.label}
              className={`rounded-xl bg-navy-deep/80 backdrop-blur-sm border p-4 text-center ${s.accent}`}
            >
              <div className="font-display text-3xl font-bold">
                <DynamicCounter target={s.value} />
              </div>
              <p className="text-[11px] text-ivory/70 tracking-wide mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* FEATURED WINNER SPOTLIGHT: ALGORHYTHM '26 – FIRST PLACE */}
        {activeFilter === 'All Certificates' && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 relative rounded-3xl p-[2px] bg-gradient-to-r from-burgundy via-gold-light to-burgundy shadow-[0_0_55px_rgba(200,167,94,0.28)]"
          >
            <div className="relative rounded-[22px] bg-gradient-to-br from-burgundy-dark via-burgundy to-navy-deep p-6 sm:p-9 overflow-hidden">
              {/* Spotlight sweep */}
              {!reducedMotion && (
                <motion.div
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-gold/15 to-transparent skew-x-[-20deg]"
                />
              )}

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                {/* Original Winner Certificate Preview */}
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => openViewer(featuredWinner)}
                    className="group block w-full rounded-xl p-2 bg-ivory border-2 border-gold shadow-gold transition-transform hover:scale-[1.02]"
                  >
                    <img
                      src={featuredWinner.fileUrl}
                      alt={featuredWinner.title}
                      className="w-full h-auto max-h-[340px] object-contain rounded-lg"
                    />
                  </button>
                </div>

                {/* Winner Honors Description */}
                <div className="lg:col-span-7 text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-navy font-display font-bold text-[11px] tracking-[0.2em] uppercase shadow-gold mb-4">
                    <motion.span
                      animate={reducedMotion ? undefined : { rotate: [-6, 6, -6] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Trophy className="w-4 h-4 text-burgundy" />
                    </motion.span>
                    Featured Achievement · First Place Winner
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-gold-foil leading-tight">
                    {featuredWinner.title}
                  </h3>
                  <p className="font-serif italic text-xl text-ivory/92 mt-1.5">
                    {featuredWinner.event} · {featuredWinner.department}
                  </p>
                  <p className="text-sm font-semibold text-gold-light uppercase tracking-[0.14em] mt-2">
                    {featuredWinner.issuer} · {featuredWinner.date}
                  </p>

                  <p className="mt-4 text-ivory/85 text-sm sm:text-base leading-relaxed max-w-xl">
                    {featuredWinner.detail} Opening this featured winner certificate triggers a
                    special Griffin wing-flapping celebration and circular Golden Snitch flight!
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openViewer(featuredWinner)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-navy font-display font-bold text-xs tracking-[0.18em] uppercase shadow-gold hover:scale-[1.03] transition"
                    >
                      <Sparkles className="w-4 h-4 text-burgundy" />
                      Celebrate &amp; View Certificate
                    </button>
                    <a
                      href={featuredWinner.fileUrl}
                      download
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold/65 text-ivory hover:bg-ivory hover:text-navy font-display text-xs tracking-[0.14em] uppercase transition"
                    >
                      <Download className="w-4 h-4 text-gold" />
                      Download Original
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Animated Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CERT_FILTERS.map((cat) => {
            const active = activeFilter === cat;
            const count =
              cat === 'All Certificates'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.categories.includes(cat)).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-2 rounded-full text-[11px] font-display tracking-[0.1em] uppercase transition-all border ${
                  active
                    ? 'bg-gold text-navy border-gold font-bold shadow-gold-sm'
                    : 'bg-navy-light/55 text-ivory/82 border-gold/30 hover:border-gold/75'
                }`}
              >
                {cat} <span className="opacity-70 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {regularCards.map((cert, i) => (
              <RoyalCertCard key={cert.id} cert={cert} index={i} onOpen={openViewer} />
            ))}
          </AnimatePresence>
        </div>

        {/* Authenticity Footer Note */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-ivory/65 text-center">
          <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
          <span>
            All {stats.total} records are unique, SHA-256 deduplicated originals uploaded directly to this archive.
          </span>
        </div>
      </div>

      {/* ================= ROYAL CERTIFICATE FULLSCREEN VIEWER ================= */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            ref={viewerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeViewer}
            className="fixed inset-0 z-[90] bg-navy-deep/92 backdrop-blur-md flex flex-col p-3 sm:p-6"
          >
            {/* Viewer Top Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap items-center justify-between gap-3 mb-3 px-4 py-3 rounded-2xl bg-navy/95 border border-gold/50 text-ivory shadow-royal"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {activeCert.featuredWinner && (
                    <Trophy className="w-4 h-4 text-gold shrink-0" />
                  )}
                  <h3 className="font-display text-sm sm:text-lg font-bold text-gold-light truncate">
                    {activeCert.title}
                  </h3>
                </div>
                <p className="text-[11px] text-ivory/75 truncate">
                  {activeCert.issuer} · {activeCert.date}
                  {activeCert.credentialCode ? ` · Code: ${activeCert.credentialCode}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
                  className="p-2 rounded-lg bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/30 transition"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2 font-mono text-[11px] text-gold-light min-w-[46px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                  className="p-2 rounded-lg bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/30 transition"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Reset zoom"
                  onClick={() => setZoom(1)}
                  className="p-2 rounded-lg bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/30 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Toggle fullscreen"
                  onClick={toggleFullscreen}
                  className="p-2 rounded-lg bg-navy-light/80 hover:bg-gold hover:text-navy border border-gold/30 transition"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <a
                  href={activeCert.fileUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-royal hover:bg-emerald-light border border-gold/40 text-[11px] font-display tracking-wider uppercase transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gold text-navy font-display font-bold text-[11px] tracking-wider uppercase transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Verify</span>
                  </a>
                )}
                <button
                  type="button"
                  aria-label="Close viewer"
                  onClick={closeViewer}
                  className="p-2 rounded-lg bg-burgundy hover:bg-burgundy-light border border-gold/50 text-ivory transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Viewer Main Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              className="relative flex-1 overflow-auto rounded-2xl border-2 border-gold/60 bg-charcoal/70 flex items-center justify-center p-4"
            >
              {/* Prev / Next Navigation Arrows */}
              <button
                type="button"
                aria-label="Previous certificate"
                onClick={goPrev}
                className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-navy/90 hover:bg-gold hover:text-navy text-gold-light border border-gold/60 shadow-gold-sm transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next certificate"
                onClick={goNext}
                className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-navy/90 hover:bg-gold hover:text-navy text-gold-light border border-gold/60 shadow-gold-sm transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <motion.div
                key={activeCert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: zoom }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'center center' }}
                className="flex items-center justify-center max-w-full max-h-full"
              >
                {activeCert.fileType === 'image' ? (
                  <img
                    src={activeCert.fileUrl}
                    alt={activeCert.title}
                    className="max-h-[75vh] max-w-[85vw] w-auto h-auto object-contain rounded-lg shadow-royal border border-gold/50 bg-ivory"
                  />
                ) : (
                  <div className="w-[85vw] max-w-4xl h-[75vh] rounded-lg overflow-hidden border border-gold/50 bg-white shadow-royal">
                    <iframe
                      src={activeCert.fileUrl}
                      title={activeCert.title}
                      className="w-full h-full"
                    />
                  </div>
                )}
              </motion.div>
            </div>

            {/* Bottom Caption Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ivory/75 px-2"
            >
              <span>
                {activeCert.detail}
              </span>
              <span className="font-mono text-gold-light shrink-0">
                {(viewerIndex ?? 0) + 1} / {filteredCerts.length} · ← → navigate · Esc close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
