/** How often to refresh the channel Shorts list (seconds). */
export const YOUTUBE_SHORTS_REVALIDATE_SECONDS = 3600;

const DEFAULT_HANDLE = "FMPFLOORINGLLC";
const FETCH_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9",
};

function uniqueVideoIdsInOrder(ids) {
  const seen = new Set();
  const out = [];
  for (const id of ids) {
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

function collectShortIdsFromYtInitialData(data) {
  const ids = [];

  function walk(node) {
    if (!node || typeof node !== "object") return;

    if (node.reelWatchEndpoint?.videoId) {
      ids.push(node.reelWatchEndpoint.videoId);
    }
    if (node.reelItemRenderer?.videoId) {
      ids.push(node.reelItemRenderer.videoId);
    }
    if (node.gridVideoRenderer?.videoId) {
      ids.push(node.gridVideoRenderer.videoId);
    }

    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    Object.values(node).forEach(walk);
  }

  walk(data);
  return uniqueVideoIdsInOrder(ids);
}

function collectShortIdsFromHtml(html) {
  const fromJson = html.match(/var ytInitialData = (.+?);<\/script>/);
  if (fromJson) {
    try {
      const data = JSON.parse(fromJson[1]);
      const ids = collectShortIdsFromYtInitialData(data);
      if (ids.length) return ids;
    } catch {
      // fall through to regex
    }
  }

  const re = /"videoId":"([a-zA-Z0-9_-]{11})"/g;
  const ids = [];
  let match;
  while ((match = re.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return uniqueVideoIdsInOrder(ids);
}

async function fetchOEmbedTitle(youtubeId) {
  try {
    const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/shorts/${youtubeId}`,
    )}&format=json`;
    const response = await fetch(url, {
      next: { revalidate: YOUTUBE_SHORTS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return "";
    const json = await response.json();
    return typeof json.title === "string" ? json.title : "";
  } catch {
    return "";
  }
}

async function fetchShortsFromChannelPage(handle, limit) {
  const url = `https://www.youtube.com/@${encodeURIComponent(handle)}/shorts`;
  const response = await fetch(url, {
    headers: FETCH_HEADERS,
    next: { revalidate: YOUTUBE_SHORTS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) {
    throw new Error(`YouTube shorts page ${response.status}`);
  }
  const html = await response.text();
  const ids = collectShortIdsFromHtml(html).slice(0, limit);
  if (!ids.length) return [];

  const titles = await Promise.all(ids.map((id) => fetchOEmbedTitle(id)));
  return ids.map((id, index) => ({
    id,
    title: titles[index] || "YouTube Short",
  }));
}

async function fetchChannelId(apiKey, handle) {
  const params = new URLSearchParams({
    part: "id",
    forHandle: handle,
    key: apiKey,
  });
  const response = await fetch(`https://www.googleapis.com/youtube/v3/channels?${params}`, {
    next: { revalidate: YOUTUBE_SHORTS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`YouTube channels ${response.status}`);
  const json = await response.json();
  return json?.items?.[0]?.id || null;
}

/** Optional: YouTube Data API — recent short videos (≤ 60s) on the channel. */
async function fetchShortsViaYouTubeApi(apiKey, handle, limit) {
  const channelId = await fetchChannelId(apiKey, handle);
  if (!channelId) return [];

  const searchParams = new URLSearchParams({
    part: "snippet",
    channelId,
    type: "video",
    order: "date",
    maxResults: String(Math.min(Math.max(limit, 1), 50)),
    key: apiKey,
  });
  const searchResponse = await fetch(
    `https://www.googleapis.com/youtube/v3/search?${searchParams}`,
    {
      next: { revalidate: YOUTUBE_SHORTS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!searchResponse.ok) throw new Error(`YouTube search ${searchResponse.status}`);
  const searchJson = await searchResponse.json();
  const items = searchJson?.items || [];
  const ids = items
    .map((item) => item?.id?.videoId)
    .filter(Boolean);
  if (!ids.length) return [];

  const videoParams = new URLSearchParams({
    part: "snippet,contentDetails",
    id: ids.join(","),
    key: apiKey,
  });
  const videosResponse = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?${videoParams}`,
    {
      next: { revalidate: YOUTUBE_SHORTS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!videosResponse.ok) throw new Error(`YouTube videos ${videosResponse.status}`);
  const videosJson = await videosResponse.json();

  const parseDurationSeconds = (iso) => {
    const m = String(iso).match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!m) return Infinity;
    return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
  };

  const shortVideos = (videosJson?.items || [])
    .filter((item) => parseDurationSeconds(item?.contentDetails?.duration) <= 60)
    .map((item) => ({
      id: item.id,
      title: item?.snippet?.title || "YouTube Short",
    }));

  return shortVideos.slice(0, limit);
}

/**
 * Latest Shorts from the FMP YouTube channel (same order as the /shorts tab when possible).
 * Uses YOUTUBE_API_KEY when set; otherwise loads the public /shorts page.
 */
export async function fetchYouTubeShorts(options = {}) {
  const handle =
    options.handle ||
    process.env.YOUTUBE_CHANNEL_HANDLE ||
    DEFAULT_HANDLE;
  const limit = options.limit ?? 12;
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (apiKey) {
    try {
      const fromApi = await fetchShortsViaYouTubeApi(apiKey, handle, limit);
      if (fromApi.length) return fromApi;
    } catch (error) {
      console.error("[youtube-shorts] API:", error?.message || error);
    }
  }

  try {
    return await fetchShortsFromChannelPage(handle, limit);
  } catch (error) {
    console.error("[youtube-shorts] channel page:", error?.message || error);
    return [];
  }
}

export function shortsToVideoItems(shorts) {
  return shorts.map(({ id, title }) => ({
    youtubeId: id,
    title: title || "YouTube Short",
  }));
}

/** Homepage `videosContent` (tabbed carousel). */
export async function mergeYoutubeShortsIntoHomeContent(content) {
  if (process.env.YOUTUBE_SHORTS_ENABLED === "false") return content;

  const shorts = await fetchYouTubeShorts();
  if (!shorts.length || !content?.videosContent?.length) return content;

  const videos = shortsToVideoItems(shorts);
  return {
    ...content,
    videosContent: content.videosContent.map((section) => ({
      ...section,
      tabs: (section.tabs || []).map((tab) => ({
        ...tab,
        videos,
      })),
    })),
  };
}

/** Educational Videos page `educationalVideosContent`. */
export async function mergeYoutubeShortsIntoVideosPage(content) {
  if (process.env.YOUTUBE_SHORTS_ENABLED === "false") return content;

  const shorts = await fetchYouTubeShorts();
  if (!shorts.length || !content?.educationalVideosContent?.length) return content;

  const videos = shortsToVideoItems(shorts);
  return {
    ...content,
    educationalVideosContent: content.educationalVideosContent.map((section) => ({
      ...section,
      buttonHref:
        section.buttonHref ||
        `https://www.youtube.com/@${process.env.YOUTUBE_CHANNEL_HANDLE || DEFAULT_HANDLE}/shorts`,
      videos,
    })),
  };
}