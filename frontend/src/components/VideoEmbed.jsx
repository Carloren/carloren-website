import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { t } from '../utils/translations.js';
import { registerPlayer, pauseOtherPlayers } from '../utils/videoPlayers.js';

// Video "facade": shows a thumbnail with a play button and only loads the real
// player (YouTube, Cloudinary or Instagram iframe) after a click. Each player
// iframe costs hundreds of KB of scripts, so the page no longer loads them all
// up front. On click the player starts playing straight away where possible.
//
// Only one video plays at a time, and a video pauses when it scrolls out of
// view. YouTube is paused through its postMessage API (keeps the position);
// Cloudinary and Instagram embeds have no such API, so they are unloaded back
// to the thumbnail instead.

const YOUTUBE_ORIGIN = 'https://www.youtube-nocookie.com';

const appendParam = (src, param) => `${src}${src.includes('?') ? '&' : '?'}${param}`;

function getVideoInfo(src, fallbackPoster) {
  const youtubeId = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/)?.[1];
  if (youtubeId) {
    return {
      provider: 'youtube',
      playSrc: appendParam(src.replace(/^https:\/\/(www\.)?youtube(-nocookie)?\.com/, YOUTUBE_ORIGIN), 'autoplay=1&enablejsapi=1'),
      poster: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
      hdPoster: `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
    };
  }
  if (src.includes('player.cloudinary.com')) {
    let poster = fallbackPoster;
    try { poster = new URL(src).searchParams.get('poster') || fallbackPoster; } catch { /* keep fallback */ }
    return { provider: 'cloudinary', playSrc: appendParam(src, 'autoplay=true'), poster };
  }
  if (src.includes('instagram.com')) {
    return { provider: 'instagram', playSrc: src, poster: fallbackPoster };
  }
  return { provider: 'other', playSrc: src, poster: fallbackPoster };
}

const sendYouTube = (iframe, message) =>
  iframe?.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE_ORIGIN);

// poster: the work's own image, used when the provider has no thumbnail.
// logoPoster: that image is a brand logo, so show it whole instead of cropped.
function VideoEmbed({ src, title, poster, language, hd = false, eager = false, logoPoster = false }) {
  const id = useId();
  const info = getVideoInfo(src, poster);
  const isYouTube = info.provider === 'youtube';
  const isInstagram = info.provider === 'instagram';
  const [playing, setPlaying] = useState(false);
  const [posterSrc, setPosterSrc] = useState(hd && info.hdPoster ? info.hdPoster : info.poster);
  const iframeRef = useRef(null);

  const pause = useCallback(() => {
    if (isYouTube) sendYouTube(iframeRef.current, { event: 'command', func: 'pauseVideo', args: '' });
    else setPlaying(false);
  }, [isYouTube]);

  // While loaded: take part in "one at a time" and pause when out of view.
  useEffect(() => {
    if (!playing) return undefined;
    const iframe = iframeRef.current;
    iframe?.focus();
    const unregister = registerPlayer(id, pause);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    if (iframe) observer.observe(iframe);

    // YouTube reports its state changes once we say we're listening; if it is
    // started from its own controls, pause the others.
    const onMessage = (event) => {
      if (!isYouTube || event.source !== iframe?.contentWindow) return;
      let data;
      try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch { return; }
      const state = data?.event === 'onStateChange' ? data.info : data?.info?.playerState;
      if (state === 1) pauseOtherPlayers(id);
    };
    const onLoad = () => isYouTube && sendYouTube(iframe, { event: 'listening', id, channel: 'widget' });
    window.addEventListener('message', onMessage);
    iframe?.addEventListener('load', onLoad);

    return () => {
      unregister();
      observer.disconnect();
      window.removeEventListener('message', onMessage);
      iframe?.removeEventListener('load', onLoad);
    };
  }, [playing, id, pause, isYouTube]);

  const play = () => {
    pauseOtherPlayers(id);
    setPlaying(true);
  };

  // Without a thumbnail there is nothing to show instead: load the player lazily.
  if (playing || !info.poster) {
    return (
      <iframe
        ref={iframeRef}
        src={playing ? info.playSrc : src}
        title={title}
        loading={playing ? undefined : 'lazy'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className={isInstagram ? 'instagram-embed' : undefined}
        scrolling={isInstagram ? 'no' : undefined}
      ></iframe>
    );
  }

  // YouTube serves a 120px grey placeholder when the HD thumbnail doesn't exist.
  const handlePosterLoad = (event) => {
    if (posterSrc !== info.poster && event.currentTarget.naturalWidth <= 120) setPosterSrc(info.poster);
  };

  return (
    <button
      type="button"
      className={`video-facade${logoPoster && posterSrc === poster ? ' video-facade-logo' : ''}`}
      onClick={play}
      aria-label={`${t(language, 'video.play')}: ${title}`}
    >
      <img
        src={posterSrc}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        onLoad={handlePosterLoad}
        onError={() => posterSrc !== info.poster && setPosterSrc(info.poster)}
      />
      <span className="video-facade-play" aria-hidden="true">
        {/* Triangle centred on its centroid, so it looks centred in the circle */}
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" focusable="false">
          <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.98-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
        </svg>
      </span>
    </button>
  );
}

export default VideoEmbed;
