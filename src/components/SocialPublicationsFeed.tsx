import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Linkedin, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/content';
import {
  DEFAULT_INSTAGRAM_POSTS,
  DEFAULT_LINKEDIN_POSTS,
  loadSocialFeed,
  type SocialPlatform,
  type SocialPostItem,
} from '../lib/socialFeed';
import { AnimatedDivider } from './AnimatedDivider';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

type FilterOption = 'all' | SocialPlatform;

function PlatformIcon({
  platform,
  className = 'w-3.5 h-3.5',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  return platform === 'instagram' ? (
    <Instagram className={className} aria-hidden="true" />
  ) : (
    <Linkedin className={className} aria-hidden="true" />
  );
}

function getPlatformMeta(platform: SocialPlatform) {
  return platform === 'instagram'
    ? {
        name: 'Instagram',
        handle: SITE_CONFIG.instagramHandle,
        cta: 'Abrir no Instagram',
      }
    : {
        name: 'LinkedIn',
        handle: SITE_CONFIG.linkedinHandle,
        cta: 'Abrir no LinkedIn',
      };
}

export function SocialPublicationsFeed() {
  const prefersReducedMotion = useReducedMotion();
  const [posts, setPosts] = useState<SocialPostItem[]>([
    DEFAULT_INSTAGRAM_POSTS[0],
    DEFAULT_LINKEDIN_POSTS[0],
    ...DEFAULT_INSTAGRAM_POSTS.slice(1),
  ]);
  const [filter, setFilter] = useState<FilterOption>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modalPost, setModalPost] = useState<SocialPostItem | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void loadSocialFeed(controller.signal).then((result) => {
      if (!controller.signal.aborted && result.posts.length > 0) {
        setPosts(result.posts);
      }
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!modalPost) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalPost(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalPost]);

  const clearHoverTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnterCard = (id: string) => {
    clearHoverTimer();
    setHoveredId(id);
  };

  const handleMouseLeaveCard = () => {
    clearHoverTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setHoveredId(null);
    }, 130);
  };

  const visiblePosts =
    filter === 'all' ? posts : posts.filter((post) => post.platform === filter);

  const filterButtons: Array<{ id: FilterOption; label: string }> = [
    { id: 'all', label: 'Todos' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'linkedin', label: 'LinkedIn' },
  ];

  return (
    <section
      id="publicacoes"
      aria-labelledby="publicacoes-heading"
      className="py-16 sm:py-22 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedDivider className="mb-16 sm:mb-20 -mt-16 sm:-mt-22" />

        {/* Quiet Editorial Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-sm font-medium tracking-[0.03em] text-[#B54812] mb-2.5">
                Publicações &amp; reflexões
              </p>
              <h2
                id="publicacoes-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(1.85rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em]"
              >
                Escritas recentes no{' '}
                <em className="italic font-normal text-[#C85A17]">Instagram</em> e no{' '}
                <em className="italic font-normal text-[#C85A17]">LinkedIn</em>.
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#5C645F] max-w-[54ch]">
                Passe o mouse sobre um registro para visualizar a prévia ou toque para
                abrir a publicação completa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar publicações por rede"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFECE4] border border-[#E6E2D8]"
              >
                {filterButtons.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFilter(tab.id);
                        setHoveredId(null);
                      }}
                      className={`min-h-[38px] px-4 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#FFFFFF] text-[#B54812] border border-[#DF6D27]/35 shadow-[0_2px_8px_rgba(30,42,36,0.06)]'
                          : 'text-[#5C645F] hover:text-[#1E2A24]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Direct External Profile Links */}
              <div className="flex items-center gap-4 text-xs sm:text-sm text-[#5C645F]">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-[#1E2A24] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                  <span className="editorial-underline">{SITE_CONFIG.instagramHandle}</span>
                </a>
                <span aria-hidden="true" className="text-[#DF6D27]">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-[#1E2A24] transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                  <span className="editorial-underline">{SITE_CONFIG.linkedinHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Subtle Compact Editorial Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {visiblePosts.map((post, idx) => {
            const meta = getPlatformMeta(post.platform);
            const isHovered = hoveredId === post.id;
            const totalInRow = 5;
            const colPos = idx % totalInRow;
            const popoverAlignClass =
              colPos === 0
                ? 'lg:left-0'
                : colPos === totalInRow - 1
                  ? 'lg:right-0'
                  : 'lg:left-1/2 lg:-translate-x-1/2';

            return (
              <Reveal key={post.id} delay={idx * 0.05} className="relative">
                <div
                  className="relative h-full"
                  onMouseEnter={() => handleMouseEnterCard(post.id)}
                  onMouseLeave={handleMouseLeaveCard}
                >
                  {/* Subtle Trigger Tile */}
                  <button
                    type="button"
                    onClick={() => setModalPost(post)}
                    aria-label={`Visualizar publicação: ${post.title}`}
                    className={`w-full h-full text-left rounded-2xl bg-[#FFFFFF] border p-3.5 flex sm:flex-col items-center sm:items-stretch gap-3.5 transition-all duration-200 cursor-pointer group ${
                      isHovered
                        ? 'border-[#DF6D27] shadow-[0_12px_30px_rgba(30,42,36,0.08)] -translate-y-0.5'
                        : 'border-[#E6E2D8] hover:border-[#DF6D27]/75'
                    }`}
                  >
                    {/* Small Subtle Thumbnail */}
                    {post.image ? (
                      <ResilientImage
                        src={post.image}
                        alt={post.imageAlt ?? post.title}
                        fallbackLabel={meta.name}
                        animateReveal={false}
                        className="w-16 h-16 sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl border border-[#E6E2D8]/80 shrink-0"
                        imgClassName="object-center"
                      />
                    ) : (
                      <div className="w-16 h-16 sm:w-full sm:aspect-[4/3] rounded-xl bg-[#EFECE4] border border-[#E6E2D8]/80 shrink-0 flex flex-col items-center justify-center p-3 text-center">
                        <PlatformIcon
                          platform={post.platform}
                          className="w-4 h-4 text-[#C85A17] mb-1.5"
                        />
                        <span className="font-serif italic text-xs sm:text-sm text-[#1E2A24] line-clamp-2">
                          {meta.name}
                        </span>
                      </div>
                    )}

                    {/* Minimal Metadata & 2-Line Clamped Title */}
                    <div className="min-w-0 flex-1 flex flex-col justify-between gap-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C645F]">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <PlatformIcon
                            platform={post.platform}
                            className="w-3 h-3 text-[#C85A17] shrink-0"
                          />
                          <span className="truncate">{meta.name}</span>
                        </span>
                        {post.publishedAt && (
                          <span className="shrink-0 tabular-nums">
                            {post.publishedAt}
                          </span>
                        )}
                      </div>

                      <p className="font-serif text-[1.08rem] leading-[1.25] text-[#1E2A24] line-clamp-2 group-hover:text-[#B54812] transition-colors">
                        {post.title}
                      </p>
                    </div>
                  </button>

                  {/* Desktop Hover Pop-up Preview */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        role="dialog"
                        aria-label={`Prévia de ${post.title}`}
                        onMouseEnter={clearHoverTimer}
                        onMouseLeave={handleMouseLeaveCard}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 10, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8, scale: 0.97 }
                        }
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`hidden lg:block absolute z-40 bottom-[calc(100%+12px)] ${popoverAlignClass} w-[340px] rounded-3xl bg-[#FFFFFF] border border-[#DF6D27]/45 shadow-[0_24px_60px_rgba(30,42,36,0.18)] overflow-hidden`}
                      >
                        {post.image && (
                          <ResilientImage
                            src={post.image}
                            alt={post.imageAlt ?? post.title}
                            fallbackLabel={meta.name}
                            animateReveal={false}
                            className="w-full aspect-[4/3] border-b border-[#E6E2D8]"
                            imgClassName="object-center"
                          />
                        )}

                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#5C645F] mb-2.5">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#B54812]">
                              <PlatformIcon
                                platform={post.platform}
                                className="w-3.5 h-3.5"
                              />
                              <span>
                                {meta.name} · {meta.handle}
                              </span>
                            </span>
                            {post.publishedAt && (
                              <span className="tabular-nums">{post.publishedAt}</span>
                            )}
                          </div>

                          <h3 className="font-serif text-xl font-normal text-[#1E2A24] leading-[1.2]">
                            {post.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-[1.65] text-[#5C645F] line-clamp-4">
                            {post.excerpt}
                          </p>

                          <div className="mt-4 pt-3.5 border-t border-[#E6E2D8] flex items-center justify-between">
                            <a
                              href={post.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E2A24] hover:text-[#B54812] transition-colors"
                            >
                              <span className="editorial-underline">{meta.cta}</span>
                              <ArrowUpRight
                                className="w-4 h-4 text-[#C85A17]"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Tap / Click Preview Pop-up Modal (Mobile & Desktop Accessible View) */}
      <AnimatePresence>
        {modalPost && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="social-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalPost(null)}
            className="fixed inset-0 z-[70] bg-[#1E2A24]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 24, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] shadow-[0_28px_70px_rgba(30,42,36,0.28)] overflow-hidden max-h-[88vh] flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E6E2D8] bg-[#F7F5F0]/70">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#B54812]">
                  <PlatformIcon
                    platform={modalPost.platform}
                    className="w-4 h-4"
                  />
                  <span>
                    {getPlatformMeta(modalPost.platform).name} ·{' '}
                    {getPlatformMeta(modalPost.platform).handle}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setModalPost(null)}
                  aria-label="Fechar prévia da publicação"
                  className="w-10 h-10 min-w-[44px] min-h-[44px] rounded-full border border-[#E6E2D8] bg-[#FFFFFF] text-[#1E2A24] hover:border-[#DF6D27] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto">
                {modalPost.image && (
                  <ResilientImage
                    src={modalPost.image}
                    alt={modalPost.imageAlt ?? modalPost.title}
                    fallbackLabel={getPlatformMeta(modalPost.platform).name}
                    animateReveal={false}
                    className="w-full aspect-[4/3] max-h-[320px] border-b border-[#E6E2D8]"
                    imgClassName="object-center"
                  />
                )}

                <div className="p-6">
                  {modalPost.publishedAt && (
                    <p className="text-xs text-[#5C645F] mb-2 tabular-nums">
                      {modalPost.publishedAt}
                    </p>
                  )}

                  <h3
                    id="social-modal-title"
                    className="font-serif text-2xl font-normal text-[#1E2A24] leading-[1.18]"
                  >
                    {modalPost.title}
                  </h3>

                  <p className="mt-3.5 text-base leading-[1.7] text-[#5C645F]">
                    {modalPost.excerpt}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E6E2D8] flex items-center justify-between gap-4">
                    <a
                      href={modalPost.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#1E2A24] text-[#F7F5F0] text-sm font-medium border border-[#F08C3A]/35 hover:bg-[#2A3A32] transition-colors whitespace-nowrap"
                    >
                      <span>{getPlatformMeta(modalPost.platform).cta}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#F08C3A]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
