/**
 * Copyright 2026 Salesforce, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { type CSSProperties, type ReactElement } from 'react';
import { Link } from '@/components/link';
import { Button } from '@/components/ui/button';
import { Component } from '@/lib/decorators/component';
import { AttributeDefinition } from '@/lib/decorators/attribute-definition';
import { type Image } from '@/types';
import { cn } from '@/lib/utils';

const ALIGNMENT_VALUES = ['Horizontal', 'Vertical'] as const;
type Alignment = (typeof ALIGNMENT_VALUES)[number];

const BANNER_COUNT_VALUES = ['1', '2', '3'] as const;
type BannerCount = (typeof BANNER_COUNT_VALUES)[number];

function normalizeAlignment(value: string | undefined): Alignment {
    return (ALIGNMENT_VALUES as readonly string[]).includes(value ?? '') ? (value as Alignment) : 'Horizontal';
}

function normalizeBannerCount(value: string | undefined): BannerCount {
    return (BANNER_COUNT_VALUES as readonly string[]).includes(value ?? '') ? (value as BannerCount) : '1';
}

/* v8 ignore start - do not test decorators in unit tests, decorator functionality is tested separately*/
@Component('promoBanner', {
    name: 'Promo Banner',
    description:
        'Promo banner block with 1, 2, or 3 image cards arranged horizontally or vertically. Each banner has an image, title, description, and CTA button.',
    group: 'Content',
})
export class PromoBannerMetadata {
    @AttributeDefinition({
        id: 'banners',
        name: 'Banners',
        description: 'Number of banner cards to display',
        type: 'enum',
        values: ['1', '2', '3'],
        defaultValue: '1',
    })
    banners?: string;

    @AttributeDefinition({
        id: 'alignment',
        name: 'Alignment',
        description: 'How the text/CTA is aligned relative to the image within each card',
        type: 'enum',
        values: ['Horizontal', 'Vertical'],
        defaultValue: 'Horizontal',
    })
    alignment?: string;

    // Banner 1
    @AttributeDefinition({ type: 'image' })
    banner1Image?: Image;

    @AttributeDefinition()
    banner1ImageAlt?: string;

    @AttributeDefinition({ defaultValue: 'New Arrivals' })
    banner1Title?: string;

    @AttributeDefinition({
        defaultValue: 'Discover the latest additions to our collection. From statement pieces to everyday essentials.',
    })
    banner1Description?: string;

    @AttributeDefinition({ defaultValue: 'SHOP NEW ARRIVALS' })
    banner1CtaText?: string;

    @AttributeDefinition({ id: 'banner1CtaLink', name: 'Banner 1 CTA Link', type: 'url', required: false })
    banner1CtaLink?: string;

    // Banner 2
    @AttributeDefinition({ type: 'image', required: false })
    banner2Image?: Image;

    @AttributeDefinition({ required: false })
    banner2ImageAlt?: string;

    @AttributeDefinition({ required: false })
    banner2Title?: string;

    @AttributeDefinition({ required: false })
    banner2Description?: string;

    @AttributeDefinition({ required: false })
    banner2CtaText?: string;

    @AttributeDefinition({ id: 'banner2CtaLink', name: 'Banner 2 CTA Link', type: 'url', required: false })
    banner2CtaLink?: string;

    // Banner 3
    @AttributeDefinition({ type: 'image', required: false })
    banner3Image?: Image;

    @AttributeDefinition({ required: false })
    banner3ImageAlt?: string;

    @AttributeDefinition({ required: false })
    banner3Title?: string;

    @AttributeDefinition({ required: false })
    banner3Description?: string;

    @AttributeDefinition({ required: false })
    banner3CtaText?: string;

    @AttributeDefinition({ id: 'banner3CtaLink', name: 'Banner 3 CTA Link', type: 'url', required: false })
    banner3CtaLink?: string;
}
/* v8 ignore stop */

interface BannerData {
    id: string;
    image?: Image;
    imageAlt?: string;
    title?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
}

interface PromoBannerCardProps {
    banner: BannerData;
    alignment: Alignment;
}

function PromoBannerCard({ banner, alignment }: PromoBannerCardProps): ReactElement {
    const isVertical = alignment === 'Vertical';
    const ctaHref = banner.ctaLink?.trim() ?? '';
    const showCta = ctaHref.length > 0 && !!banner.ctaText?.trim();

    const focalX = banner.image?.focal_point?.x ? `${banner.image.focal_point.x}%` : '50%';
    const focalY = banner.image?.focal_point?.y ? `${banner.image.focal_point.y}%` : '50%';
    const objectPosition: CSSProperties = { objectPosition: `${focalX} ${focalY}` };

    const gradientStyle: CSSProperties = isVertical
        ? {
              backgroundImage: 'linear-gradient(225.47deg, rgba(0, 0, 0, 0) 16.903%, rgba(0, 0, 0, 0.5) 72.038%)',
          }
        : {
              backgroundImage: 'linear-gradient(205.02deg, rgba(0, 0, 0, 0) 16.903%, rgba(0, 0, 0, 0.5) 72.038%)',
          };

    const content = (
        <div
            className={cn(
                'flex flex-col gap-3 items-start',
                isVertical ? 'flex-1 min-w-0 relative p-6' : 'absolute inset-x-0 bottom-0 p-6'
            )}>
            {banner.title && (
                <h3
                    className={cn(
                        'text-2xl font-semibold leading-[1.2] tracking-[-0.6px] w-full break-words',
                        isVertical ? 'text-card-foreground' : 'text-primary-foreground'
                    )}>
                    {banner.title}
                </h3>
            )}
            {banner.description && (
                <p
                    className={cn(
                        'text-sm font-normal leading-5 w-full break-words',
                        isVertical ? 'text-muted-foreground' : 'text-primary-foreground/90'
                    )}>
                    {banner.description}
                </p>
            )}
            {showCta && (
                <Button asChild variant="default" className="mt-1">
                    <Link to={ctaHref}>{banner.ctaText}</Link>
                </Button>
            )}
        </div>
    );

    return (
        <div
            className={cn(
                'bg-card overflow-hidden relative shadow-sm flex',
                isVertical ? 'w-full items-stretch' : 'flex-1 flex-col items-stretch min-w-0'
            )}>
            <div
                className={cn(
                    'relative bg-muted overflow-hidden',
                    isVertical ? 'flex-1 min-w-0 h-[500px]' : 'w-full h-[500px]'
                )}>
                {banner.image?.url ? (
                    <img
                        src={banner.image.url}
                        alt={banner.imageAlt ?? banner.title ?? ''}
                        className="absolute inset-0 w-full h-full object-cover"
                        style={objectPosition}
                        loading="lazy"
                    />
                ) : (
                    <div className="absolute inset-0 bg-muted" />
                )}
                {!isVertical && (
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={gradientStyle} />
                )}
            </div>

            {content}
        </div>
    );
}

export default function PromoBanner({
    banners,
    alignment,
    banner1Image,
    banner1ImageAlt,
    banner1Title,
    banner1Description,
    banner1CtaText,
    banner1CtaLink,
    banner2Image,
    banner2ImageAlt,
    banner2Title,
    banner2Description,
    banner2CtaText,
    banner2CtaLink,
    banner3Image,
    banner3ImageAlt,
    banner3Title,
    banner3Description,
    banner3CtaText,
    banner3CtaLink,
}: {
    banners?: string;
    alignment?: string;
    banner1Image?: Image;
    banner1ImageAlt?: string;
    banner1Title?: string;
    banner1Description?: string;
    banner1CtaText?: string;
    banner1CtaLink?: string;
    banner2Image?: Image;
    banner2ImageAlt?: string;
    banner2Title?: string;
    banner2Description?: string;
    banner2CtaText?: string;
    banner2CtaLink?: string;
    banner3Image?: Image;
    banner3ImageAlt?: string;
    banner3Title?: string;
    banner3Description?: string;
    banner3CtaText?: string;
    banner3CtaLink?: string;
}): ReactElement {
    const resolvedCount = normalizeBannerCount(banners);
    const resolvedAlignment = normalizeAlignment(alignment);
    const count = Number(resolvedCount);

    const allBanners: BannerData[] = [
        {
            id: 'banner-1',
            image: banner1Image,
            imageAlt: banner1ImageAlt,
            title: banner1Title,
            description: banner1Description,
            ctaText: banner1CtaText,
            ctaLink: banner1CtaLink,
        },
        {
            id: 'banner-2',
            image: banner2Image,
            imageAlt: banner2ImageAlt,
            title: banner2Title,
            description: banner2Description,
            ctaText: banner2CtaText,
            ctaLink: banner2CtaLink,
        },
        {
            id: 'banner-3',
            image: banner3Image,
            imageAlt: banner3ImageAlt,
            title: banner3Title,
            description: banner3Description,
            ctaText: banner3CtaText,
            ctaLink: banner3CtaLink,
        },
    ].slice(0, count);

    const isVertical = resolvedAlignment === 'Vertical';
    const isMultiCard = count > 1;

    return (
        <section
            className={cn(
                'section-container py-6 flex',
                isVertical && isMultiCard
                    ? 'flex-col gap-6 items-stretch justify-center'
                    : isMultiCard
                      ? 'gap-6 items-stretch'
                      : 'items-center'
            )}>
            {allBanners.map((banner) => (
                <PromoBannerCard key={banner.id} banner={banner} alignment={resolvedAlignment} />
            ))}
        </section>
    );
}
