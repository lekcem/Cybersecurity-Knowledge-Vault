(async () => {
  const panel = document.querySelector('ytd-playlist-panel-renderer');
  const items = panel?.querySelector('#items');

  if (!panel || !items) {
    console.error(' YouTube playlist panel not found.');
    return;
  }

  console.log(' Loading playlist videos...');

  let previousCount = 0;
  let stableCount = 0;

  // Scroll the playlist until no more videos load
  while (stableCount < 5) {
    items.scrollTop = items.scrollHeight;

    // Dispatch a scroll event in case YouTube needs it
    items.dispatchEvent(new Event('scroll', { bubbles: true }));

    await new Promise(resolve => setTimeout(resolve, 1000));

    const count = items.querySelectorAll(
      'ytd-playlist-panel-video-renderer'
    ).length;

    console.log(`Loaded: ${count} videos`);

    if (count === previousCount) {
      stableCount++;
    } else {
      stableCount = 0;
      previousCount = count;
    }
  }

  // Extract videos
  const videos = [...items.querySelectorAll(
    'ytd-playlist-panel-video-renderer'
  )]
    .map((video, i) => {
      const link = video.querySelector('a#wc-endpoint');
      const title = video.querySelector('#video-title');

      if (!link || !title) return null;

      const url = new URL(link.href, location.origin);

      return {
        index: i + 1,
        title: title.getAttribute('title') || title.textContent.trim(),
        url: `https://www.youtube.com/watch?v=${url.searchParams.get('v')}`
      };
    })
    .filter(Boolean);

  // Remove duplicate videos
  const uniqueVideos = [
    ...new Map(videos.map(video => [video.url, video])).values()
  ];

  console.log(`\n Found ${uniqueVideos.length} videos`);
  console.table(uniqueVideos);

  // JSON
  copy(JSON.stringify(uniqueVideos, null, 2));

  console.log(
    '📋 JSON data has been copied to your clipboard.'
  );

})();