/** Builds a YouTube search URL — used since no bundled video/GIF assets exist for exercises or recipes. */
export function youtubeTutorialUrl(query: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}

export function openTutorial(query: string) {
  window.open(youtubeTutorialUrl(query), '_blank', 'noopener,noreferrer')
}
