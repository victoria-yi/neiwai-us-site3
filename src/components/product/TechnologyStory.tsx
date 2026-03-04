'use client';

import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import type { TechnologyFeature } from '@/lib/products';

interface TechnologyStoryProps {
  features: TechnologyFeature[];
  productName: string;
}

export default function TechnologyStory({ features, productName }: TechnologyStoryProps) {
  const displayFeatures = features.slice(0, 3);

  return (
    <section className="border-t border-sand bg-white" data-section="the-details-that-disappear">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-20">
        {/* Header — aligned with Complete the set / You may also like */}
        <FadeIn>
          <div className="mb-1">
            <h2 className="font-display text-[22px] lg:text-[26px] font-light text-ink tracking-tight">
              The details that disappear
            </h2>
          </div>
          <p className="font-body text-[13px] text-taupe mt-2 max-w-xl leading-relaxed">
            Each element resolved so nothing shows, nothing shifts, nothing presses.
          </p>
        </FadeIn>

        {/* Three columns — slightly smaller images, more spacing between */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-16">
          {displayFeatures.map((feature, index) => (
            <FadeIn key={feature.number} delay={index * 0.08}>
              <article className="group flex flex-col">
                {/* Image — 90% of column width, left-aligned with text */}
                {feature.image && (
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand/30 w-full max-w-[90%]">
                    <Image
                      src={feature.image}
                      alt={feature.headline}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      style={feature.imageObjectPosition ? { objectPosition: feature.imageObjectPosition } : undefined}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      unoptimized={feature.image.startsWith('/images/')}
                    />
                  </div>
                )}

                {/* Heading + description — same width as image above for left/right alignment */}
                <div className="mt-4 w-full max-w-[90%]">
                  <h3 className="font-display text-[15px] lg:text-[16px] font-light text-ink tracking-tight">
                    {feature.headline}
                  </h3>
                  <p className="font-body text-[12px] lg:text-[13px] text-taupe leading-relaxed mt-2">
                    {feature.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
