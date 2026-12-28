"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Ruler,
  Sparkles,
} from "lucide-react";
import { Product } from "@/types/product";
import { TactileButton } from "./TactileButton";

interface ProductCardProps {
  product: Product;
  triesLeftToday: number;
  whatsappNumber: string;
  onOpenSizeGuide?: () => void;
}

export function ProductCard({
  product,
  triesLeftToday,
  whatsappNumber,
  onOpenSizeGuide,
}: ProductCardProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes?.[0] ?? "M"
  );
  const [copied, setCopied] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const images =
    product.image_urls.length > 0
      ? product.image_urls
      : ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"];

  const discountPercent =
    product.original_price > product.discounted_price
      ? Math.round(
          ((product.original_price - product.discounted_price) /
            product.original_price) *
            100
        )
      : 0;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(product.product_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const scrollToImage = (index: number) => {
    const clamped = Math.max(0, Math.min(images.length - 1, index));
    setActiveImage(clamped);
    if (galleryRef.current) {
      galleryRef.current.scrollTo({
        left: clamped * galleryRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const handleGalleryScroll = () => {
    if (!galleryRef.current) return;
    const width = galleryRef.current.clientWidth;
    if (width > 0) {
      const idx = Math.round(galleryRef.current.scrollLeft / width);
      if (idx !== activeImage) setActiveImage(idx);
    }
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ZÉRISE! I'd like to order ${product.product_code} — ${product.title} (₹${product.discounted_price.toLocaleString("en-IN")}).`
  )}`;

  return (
    <div className="flex flex-col">
      <article className="theme-transition flex flex-1 flex-col border border-[var(--border)] bg-[var(--surface)]">
        {/* Top Bar: Platform Badge (for Curated Picks) + Unique Brand Code (ZR-XXX) */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            {product.product_type === "affiliate" && product.platform ? (
              <span className="border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--fg)]">
                {product.platform}
              </span>
            ) : (
              <span className="border border-[#D4AF37] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                Zérise Studio
              </span>
            )}
          </div>

          <TactileButton
            type="button"
            onClick={handleCopyCode}
            title="Copy product code"
            className="flex items-center gap-1.5 text-[11px] font-mono font-medium tracking-wider text-[var(--muted)] hover:text-[var(--fg)]"
          >
            <span>{product.product_code}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </TactileButton>
        </div>

        {/* Swipeable Image Gallery */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg)]">
          <div
            ref={galleryRef}
            onScroll={handleGalleryScroll}
            className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto"
          >
            {images.map((src, idx) => (
              <div
                key={`${product.product_code}-img-${idx}`}
                className="relative h-full w-full shrink-0 snap-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${product.title} view ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Solid Gold % OFF Badge */}
          {discountPercent > 0 && (
            <span className="absolute left-3 top-3 bg-[#D4AF37] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
              {discountPercent}% OFF
            </span>
          )}

          {/* Carousel Controls */}
          {images.length > 1 && (
            <>
              {activeImage > 0 && (
                <TactileButton
                  type="button"
                  onClick={() => scrollToImage(activeImage - 1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--fg)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </TactileButton>
              )}
              {activeImage < images.length - 1 && (
                <TactileButton
                  type="button"
                  onClick={() => scrollToImage(activeImage + 1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--fg)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </TactileButton>
              )}

              <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => scrollToImage(idx)}
                    className={`h-1.5 transition-all ${
                      idx === activeImage
                        ? "w-4 bg-[#D4AF37]"
                        : "w-1.5 bg-[var(--bg)]/80 border border-[var(--border)]"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="text-sm font-medium leading-snug text-[var(--fg)]">
              {product.title}
            </h3>
            {product.description && (
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                {product.description}
              </p>
            )}

            {/* Size Selector Pills + Size Guide (Affiliate Curated Picks) */}
            {product.product_type === "affiliate" && product.sizes.length > 0 && (
              <div className="mt-3.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    Size
                  </span>
                  {onOpenSizeGuide && (
                    <button
                      type="button"
                      onClick={onOpenSizeGuide}
                      className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] underline underline-offset-4 hover:text-[var(--fg)]"
                    >
                      <Ruler className="h-3 w-3" />
                      Size Guide
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <TactileButton
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? "border border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                            : "border border-[var(--border)] bg-transparent text-[var(--fg)] hover:border-[var(--fg)]"
                        }`}
                      >
                        {size}
                      </TactileButton>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Pricing + Primary Action */}
          <div className="mt-4 pt-3 border-t border-[var(--border)]">
            <div className="mb-3 flex items-baseline gap-2.5">
              <span className="text-base font-semibold tracking-tight text-[var(--fg)]">
                ₹{product.discounted_price.toLocaleString("en-IN")}
              </span>
              {product.original_price > product.discounted_price && (
                <span className="text-xs text-[var(--muted)] line-through">
                  ₹{product.original_price.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {product.product_type === "affiliate" ? (
              <a
                href={product.affiliate_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <TactileButton
                  type="button"
                  className="flex w-full items-center justify-center gap-2 bg-[var(--fg)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--bg)]"
                >
                  <span>Buy It</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </TactileButton>
              </a>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <TactileButton
                  type="button"
                  className="flex w-full items-center justify-center gap-2 bg-[var(--fg)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--bg)]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Order on WhatsApp</span>
                </TactileButton>
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Directly Below Every Card: Wear It Out • X left today */}
      {product.tryon_enabled && (
        <Link href={`/try-on/${product.product_code}`} className="mt-2 block">
          <TactileButton
            type="button"
            className="theme-transition flex w-full items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium tracking-wide text-[var(--fg)] hover:border-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>
              Wear It Out •{" "}
              <strong className="font-semibold text-[#D4AF37]">
                {triesLeftToday} left today
              </strong>
            </span>
          </TactileButton>
        </Link>
      )}
    </div>
  );
}
