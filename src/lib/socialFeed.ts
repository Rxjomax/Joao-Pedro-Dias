import { SITE_CONFIG } from '../data/content';

export type SocialPlatform = 'instagram' | 'linkedin';

export interface SocialPostItem {
  id: string;
  platform: SocialPlatform;
  title: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  url: string;
  publishedAt?: string;
  isLiveSynced?: boolean;
}

/**
 * Publicações reais extraídas dos canais oficiais de João Pedro Dias.
 * Quando VITE_INSTAGRAM_FEED_URL e/ou VITE_LINKEDIN_FEED_URL estiverem configuradas
 * (ex.: feed JSON do Behold.so ou RSS.app), novas postagens substituem automaticamente
 * os itens da respectiva rede sempre que forem publicadas.
 */
export const DEFAULT_INSTAGRAM_POSTS: SocialPostItem[] = [
  {
    id: 'ig-dar-nome',
    platform: 'instagram',
    title: 'Dar nome para prevenir, dar nome para remediar',
    excerpt:
      'Publicação autoral no @jpdiaspsi sobre a importância de colocar em palavras o que atravessa a experiência — tanto no cuidado preventivo quanto na elaboração das dores.',
    image: SITE_CONFIG.images.darNomeGraphic,
    imageAlt: 'Arte do @jpdiaspsi: dar nome para prevenir, dar nome para remediar',
    url: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-chuva',
    platform: 'instagram',
    title: '“Chuva, ecoava, me faz harmonia”',
    excerpt:
      'Escrita manuscrita em papel artesanal publicada no @jpdiaspsi — fragmentos poéticos que acompanham o olhar clínico sobre ritmo, escuta e respiro.',
    image: SITE_CONFIG.images.poetryRain,
    imageAlt: 'Anotação manuscrita publicada no @jpdiaspsi sobre chuva e harmonia',
    url: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-aquarela',
    platform: 'instagram',
    title: 'Travessias e a beleza do que é possível',
    excerpt:
      'Aquarela sobre caderno manuscrito compartilhada no @jpdiaspsi — um retrato do gesto de se lançar a novos ciclos mesmo sem ter todas as certezas.',
    image: SITE_CONFIG.images.watercolorSea,
    imageAlt: 'Aquarela sobre caderno manuscrito retratando um salto ao mar',
    url: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-janela',
    platform: 'instagram',
    title: 'Pausa, horizonte e perspectiva',
    excerpt:
      'Registro fotográfico publicado no @jpdiaspsi — um convite a olhar para além do peso imediato do dia e abrir espaço para novas formas de ser.',
    image: SITE_CONFIG.images.archedWindow,
    imageAlt: 'Silhueta em janela em arco contemplando o pôr do sol dourado',
    url: SITE_CONFIG.instagramUrl,
  },
];

export const DEFAULT_LINKEDIN_POSTS: SocialPostItem[] = [
  {
    id: 'li-profile-updates',
    platform: 'linkedin',
    title: 'Artigos, grupos e reflexões profissionais no LinkedIn',
    excerpt:
      'Acompanhe a trajetória em psicologia clínica psicanalítica (UFPE · CPPL), trabalhos em grupo, palestras e publicações recentes diretamente no perfil de João Pedro Dias no LinkedIn.',
    image: SITE_CONFIG.images.studioSpace,
    imageAlt: 'Consultório de João Pedro Dias em Recife',
    url: SITE_CONFIG.linkedinUrl,
  },
];

interface RawExternalPost {
  id?: string | number;
  guid?: string;
  permalink?: string;
  url?: string;
  link?: string;
  title?: string;
  caption?: string;
  prunedCaption?: string;
  content_text?: string;
  summary?: string;
  description?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  image?: string;
  banner_image?: string;
  timestamp?: string;
  date_published?: string;
  pubDate?: string;
  attachments?: Array<{ url?: string; mime_type?: string }>;
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function deriveTitle(rawTitle: string | undefined, bodyText: string, fallback: string): string {
  const cleanedTitle = rawTitle ? stripHtml(rawTitle) : '';
  if (cleanedTitle.length >= 4) {
    return cleanedTitle.length > 88 ? `${cleanedTitle.slice(0, 85).trim()}…` : cleanedTitle;
  }

  const firstSentence = bodyText.split(/\n|(?<=[.!?])\s+/)[0]?.trim() || '';
  if (firstSentence.length >= 4) {
    return firstSentence.length > 88
      ? `${firstSentence.slice(0, 85).trim()}…`
      : firstSentence;
  }

  return fallback;
}

function formatDatePtBr(rawDate?: string): string | undefined {
  if (!rawDate) return undefined;
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

function normalizeExternalFeed(
  payload: unknown,
  platform: SocialPlatform
): SocialPostItem[] {
  const list: RawExternalPost[] = Array.isArray(payload)
    ? payload
    : payload && typeof payload === 'object'
      ? ((payload as { items?: RawExternalPost[]; posts?: RawExternalPost[]; data?: RawExternalPost[] })
          .items ??
          (payload as { posts?: RawExternalPost[] }).posts ??
          (payload as { data?: RawExternalPost[] }).data ??
          [])
      : [];

  const fallbackUrl =
    platform === 'instagram' ? SITE_CONFIG.instagramUrl : SITE_CONFIG.linkedinUrl;
  const fallbackTitle =
    platform === 'instagram'
      ? `Publicação em ${SITE_CONFIG.instagramHandle}`
      : 'Publicação no LinkedIn';

  return list
    .slice(0, 6)
    .map((item, idx): SocialPostItem | null => {
      const rawBody =
        item.prunedCaption ??
        item.caption ??
        item.content_text ??
        item.summary ??
        item.description ??
        '';
      const cleanedBody = stripHtml(rawBody);
      const title = deriveTitle(item.title, cleanedBody, fallbackTitle);
      const excerpt =
        cleanedBody.length > 0
          ? cleanedBody.length > 340
            ? `${cleanedBody.slice(0, 337).trim()}…`
            : cleanedBody
          : title;

      const imageFromAttachment = item.attachments?.find((att) =>
        att.mime_type?.startsWith('image/')
      )?.url;
      const image =
        item.thumbnailUrl ||
        item.mediaUrl ||
        item.image ||
        item.banner_image ||
        imageFromAttachment;

      const url = item.permalink || item.url || item.link || fallbackUrl;

      if (!title && !image) return null;

      return {
        id: `${platform}-${String(item.id ?? item.guid ?? idx)}`,
        platform,
        title,
        excerpt,
        image,
        imageAlt: title,
        url,
        publishedAt: formatDatePtBr(
          item.timestamp ?? item.date_published ?? item.pubDate
        ),
        isLiveSynced: true,
      };
    })
    .filter((entry): entry is SocialPostItem => entry !== null);
}

async function fetchPlatformFeed(
  feedUrl: string | undefined,
  platform: SocialPlatform,
  signal: AbortSignal
): Promise<SocialPostItem[] | null> {
  if (!feedUrl || !feedUrl.trim()) return null;

  try {
    const response = await fetch(feedUrl.trim(), {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    const normalized = normalizeExternalFeed(data, platform);
    return normalized.length > 0 ? normalized : null;
  } catch {
    return null;
  }
}

export async function loadSocialFeed(signal: AbortSignal): Promise<{
  posts: SocialPostItem[];
  liveInstagram: boolean;
  liveLinkedin: boolean;
}> {
  const igUrl = import.meta.env.VITE_INSTAGRAM_FEED_URL as string | undefined;
  const liUrl = import.meta.env.VITE_LINKEDIN_FEED_URL as string | undefined;

  const [igLive, liLive] = await Promise.all([
    fetchPlatformFeed(igUrl, 'instagram', signal),
    fetchPlatformFeed(liUrl, 'linkedin', signal),
  ]);

  const igPosts = igLive ?? DEFAULT_INSTAGRAM_POSTS;
  const liPosts = liLive ?? DEFAULT_LINKEDIN_POSTS;

  // Interleave LinkedIn & Instagram subtly so both channels stay visible right away
  const merged: SocialPostItem[] = [];
  const maxLen = Math.max(igPosts.length, liPosts.length);
  for (let i = 0; i < maxLen; i++) {
    if (igPosts[i]) merged.push(igPosts[i]);
    if (liPosts[i]) merged.push(liPosts[i]);
  }

  return {
    posts: merged.slice(0, 8),
    liveInstagram: Boolean(igLive),
    liveLinkedin: Boolean(liLive),
  };
}
