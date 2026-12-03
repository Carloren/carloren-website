import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MediaPlayer from './MediaPlayer.jsx';
import PlayIcon from './PlayIcon.jsx';
import { t } from '../utils/translations.js';
import { registerPlayer, pauseOtherPlayers } from '../utils/videoPlayers.js';
import { isMediaFile } from '../utils/media.js';
import { localePath } from '../utils/locale.js';
import { PRIVACY_PATH } from '../utils/richText.js';

// Picks the player for a work's video:
// - audio and video files on Cloudinary → MediaPlayer, our own player;
// - YouTube (or any other embed) → a "facade": a thumbnail with a play button
//   that only loads the real player iframe after a click (each YouTube iframe
//   costs ~3 MB of scripts), which then starts playing straight away. YouTube
//   stores some data in the browser once it plays (no cookies, but still
//   storage), so its thumbnails say so, with a link to the privacy page.
//
// Only one video plays at a time, and a video pauses when it scrolls out of
// view (utils/videoPlayers.js). YouTube is paused through its postMessage API
// and keeps its position; any other embed is unloaded back to the thumbnail.
function VideoEmbed(props) {
  return isMediaFile(props.src) ? <MediaPlayer {...props} /> : <EmbedFacade {...props} />;
}

const YOUTUBE_ORIGIN = 'https://www.youtube-nocookie.com';

const appendParam = (src, param) => `${src}${src.includes('?') ? '&' : '?'}${param}`;

function getEmbedInfo(src, fallbackPoster) {
  const youtubeId = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/)?.[1];
  if (youtubeId) {
    return {
      provider: 'youtube',
      playSrc: appendParam(src.replace(/^https:\/\/(www\.)?youtube(-nocookie)?\.com/, YOUTUBE_ORIGIN), 'autoplay=1&enablejsapi=1'),
      poster: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
      hdPoster: `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
    };
  }
  return { provider: 'other', playSrc: src, poster: fallbackPoster };
}

const sendYouTube = (iframe, message) =>
  iframe?.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE_ORIGIN);

// poster: the work's own image, used when the provider has no thumbnail.
// logoPoster: that image is a brand logo, so show it whole instead of cropped.
function EmbedFacade({ src, title, poster, language, hd = false, eager = false, logoPoster = false }) {
  const id = useId();
  const info = getEmbedInfo(src, poster);
  const isYouTube = info.provider === 'youtube';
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
      ></iframe>
    );
  }

  // YouTube serves a 120px grey placeholder when the HD thumbnail doesn't exist.
  const handlePosterLoad = (event) => {
    if (posterSrc !== info.poster && event.currentTarget.naturalWidth <= 120) setPosterSrc(info.poster);
  };

  const noticeId = `${id}-notice`;
  const facade = (
    <button
      type="button"
      className={`video-facade${logoPoster && posterSrc === poster ? ' video-facade-logo' : ''}`}
      onClick={play}
      aria-label={`${t(language, 'video.play')}: ${title}`}
      aria-describedby={isYouTube ? noticeId : undefined}
    >
      <img
        src={posterSrc}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        onLoad={handlePosterLoad}
        onError={() => posterSrc !== info.poster && setPosterSrc(info.poster)}
      />
      <PlayIcon />
    </button>
  );
  if (!isYouTube) return facade;

  // Over the thumbnail; a click on its text plays the video, as the rest of it
  return (
    <div className="video-facade-wrap">
      {facade}
      <p className="video-notice" id={noticeId}>
        {t(language, 'video.youtubeNotice')} ·{' '}
        <Link to={`${localePath(language, PRIVACY_PATH)}#youtube`}>{t(language, 'video.youtubeNoticeLink')}</Link>
      </p>
    </div>
  );
}

export default VideoEmbed;
