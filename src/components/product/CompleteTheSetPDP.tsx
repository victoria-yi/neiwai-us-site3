'use client';

import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import type { Product } from '@/lib/products';
import { formatPrice } from '@/lib/utils';

interface CompleteTheSetPDPProps {
  products: Product[];
  /** Optional short line (e.g. fabric or line description) shown below title, like Negative */
  subtitle?: string;
}

export default function CompleteTheSetPDP({ products, subtitle }: CompleteTheSetPDPProps) {
  return (
    <section className="border-t border-sand bg-white" data-section="complete-the-set">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-20">
        {/* Header: left-aligned, title only — matches You may also like */}
        <FadeIn>
          <h2 className="font-display text-[28px] lg:text-[36px] font-light text-ink tracking-tight">
            Complete the set
          </h2>
        </FadeIn>

        {/* Two cards: image left, name+price right, SELECT A SIZE below image */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
          {products.length === 0 ? (
            <p className="font-body text-[14px] text-taupe col-span-full">
              Pair with matching briefs from the same line.
            </p>
          ) : products.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.06}>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                {/* Left: image only */}
                <Link
                  href={`/${product.category}/${product.slug}`}
                  className="sm:w-[58%] block relative aspect-[3/4] overflow-hidden bg-sand/20"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, 45vw"
                  />
                </Link>

                {/* Right: name + price + SELECT A SIZE button — aligned with bottom of image */}
                <div className="sm:w-[42%] flex flex-col justify-end">
                  <Link
                    href={`/${product.category}/${product.slug}`}
                    className="font-body text-[14px] lg:text-[15px] text-ink hover:text-accent transition-colors leading-snug"
                  >
                    {product.name}
                  </Link>
                  <p className="font-body text-[14px] text-ink mt-2">
                    {formatPrice(product.price)}
                  </p>
                  <Link
                    href={`/${product.category}/${product.slug}`}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-w-[160px] mt-4 py-3 px-4 font-body text-[11px] font-medium tracking-[0.12em] uppercase text-ink bg-white border border-ink/25 hover:border-ink/50 hover:bg-sand/20 transition-colors duration-200 self-start"
                  >
                    Select a size
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden className="shrink-0">
                      <path d="M1 5L5 1L9 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
