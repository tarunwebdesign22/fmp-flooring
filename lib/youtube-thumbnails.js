/** sddefault/hqdefault exist for every video; oardefault (vertical) is optional for Shorts. */
export function youtubeThumbnailCandidates(youtubeId) {
  if (!youtubeId) return [];
  return [
    `https://i.ytimg.com/vi/${youtubeId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${youtubeId}/oardefault.jpg`,
  ];
}

export function youtubeThumbnailPrimary(youtubeId) {
  return youtubeThumbnailCandidates(youtubeId)[0];
}