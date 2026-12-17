import { useEffect, useState } from 'react';

interface AppSlide {
  src: string;
  label: string;
  alt: string;
}

interface AppGalleryConfig {
  aspect: 'promo' | 'iphone' | 'ipad';
  caption: string;
  slides: AppSlide[];
}

const APP_GALLERIES: Record<string, AppGalleryConfig> = {
  axisnet: {
    aspect: 'promo',
    caption: 'Official App Store promotional banners',
    slides: [
      { src: './grimoire/axisnet/01-home.jpg', label: 'Home', alt: 'AXISNet redesigned Home screen banner' },
      { src: './grimoire/axisnet/02-playground.jpg', label: 'Playground', alt: 'AXISNet Playground rewards banner' },
      { src: './grimoire/axisnet/03-paket-suka-suka.jpg', label: 'Suka-Suka', alt: 'AXISNet Paket Suka-Suka recommendations banner' },
      { src: './grimoire/axisnet/04-axis-stamp.jpg', label: 'AXIS Stamp', alt: 'AXISNet AXIS Stamp loyalty banner' },
      { src: './grimoire/axisnet/05-beli-paket.jpg', label: 'Beli Paket', alt: 'AXISNet package purchase banner' },
      { src: './grimoire/axisnet/06-axis-lifestyle.jpg', label: 'Lifestyle+', alt: 'AXISNet Lifestyle+ subscriptions banner' },
      { src: './grimoire/axisnet/07-alifetime.jpg', label: 'Alifetime', alt: 'AXISNet Alifetime membership banner' },
      { src: './grimoire/axisnet/08-redeem-aigo.jpg', label: 'Redeem AIGO', alt: 'AXISNet voucher AIGO redemption banner' },
    ],
  },
  bgle: {
    aspect: 'iphone',
    caption: 'Captured on iPhone 16 Pro Simulator',
    slides: [
      { src: './grimoire/bgle/01-home-map.jpg', label: 'Map', alt: 'Bgle Home Map showing Seoul playgrounds, custom markers, and quick playground bar' },
      { src: './grimoire/bgle/02-playground-list.jpg', label: 'Playgrounds', alt: 'Bgle nearby and bookmarked playgrounds list' },
      { src: './grimoire/bgle/01-login.jpg', label: 'Sign In', alt: 'Bgle social login screen with Kakao, Naver, and Apple Sign In' },
      { src: './grimoire/bgle/02-friends.jpg', label: 'Friends', alt: 'Bgle friends invite screen and custom bottom navigation' },
    ],
  },
  seeds: {
    aspect: 'ipad',
    caption: 'iPad Pro captures & storybook scenes',
    slides: [
      { src: './grimoire/seeds/02-homepage.jpg', label: 'Home', alt: 'SEEDS iPad landscape home screen with illustrated characters' },
      { src: './grimoire/seeds/01-onboarding.jpg', label: 'Onboarding', alt: 'SEEDS iPad child profile onboarding screen' },
      { src: './grimoire/seeds/04-scene-5.jpg', label: 'Story I', alt: 'SEEDS interactive illustrated storybook scene 5' },
      { src: './grimoire/seeds/05-scene-7.jpg', label: 'Story II', alt: 'SEEDS interactive illustrated storybook scene 7' },
      { src: './grimoire/seeds/06-scene-9.jpg', label: 'Story III', alt: 'SEEDS interactive illustrated storybook scene 9' },
    ],
  },
  'caffeine-store': {
    aspect: 'iphone',
    caption: 'Captured on iPhone 16 Pro Simulator',
    slides: [
      { src: './grimoire/caffeine/01-orders.jpg', label: 'Orders', alt: 'Caffeine Store incoming order queue and QR scan screen' },
      { src: './grimoire/caffeine/02-drawer.jpg', label: 'Menu', alt: 'Caffeine Store franchise operations side drawer' },
    ],
  },
};

interface AppScreenshotGalleryProps {
  projectId: string;
  reducedMotion: boolean;
}

export function hasAppGallery(projectId: string): boolean {
  return projectId in APP_GALLERIES;
}

export function AppScreenshotGallery({ projectId, reducedMotion }: AppScreenshotGalleryProps) {
  const gallery = APP_GALLERIES[projectId];
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const count = gallery ? gallery.slides.length : 0;

  useEffect(() => {
    if (!gallery || count <= 1 || reducedMotion || hovered) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, projectId === 'axisnet' ? 4200 : 4800);
    return () => window.clearInterval(timer);
  }, [gallery, count, reducedMotion, hovered, projectId]);

  if (!gallery) return null;

  const current = gallery.slides[index];
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <div
      className={`real-app-gallery aspect-${gallery.aspect}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`real-app-frame frame-${gallery.aspect}`}>
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="real-app-shot"
          loading="lazy"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              className="real-app-nav prev"
              onClick={() => step(-1)}
              aria-label={`Previous ${projectId} screen`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="real-app-nav next"
              onClick={() => step(1)}
              aria-label={`Next ${projectId} screen`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}

        <span className="real-app-counter">
          {index + 1} / {count}
        </span>
      </div>

      <div className="real-app-controls" role="tablist" aria-label={`${projectId} screens`}>
        {gallery.slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`real-app-pill ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          >
            {slide.label}
          </button>
        ))}
      </div>

      <span className="real-app-caption">{gallery.caption}</span>
    </div>
  );
}
