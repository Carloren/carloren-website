import { useCallback, useEffect, useId, useRef, useState } from 'react';
import '@fontsource/orbitron/latin-400.css';
import PlayIcon from './PlayIcon.jsx';
import { t } from '../utils/translations.js';
import { registerPlayer, pauseOtherPlayers } from '../utils/videoPlayers.js';
import { isAudioFile, audioDeliveryUrl, formatTime } from '../utils/media.js';
import { cardImage } from '../utils/images.js';

// Our own audio/video player for files hosted on Cloudinary, styled after
// Cloudinary's dark player skin: translucent bottom bar with a thin progress
// line, ±10 s buttons, volume, Orbitron time and fullscreen (video only).
//
// One click plays (with sound); pausing keeps the position; only one player
// sounds at a time and it pauses when it scrolls out of view. Audio shows the
// poster the whole time; video shows its frames. Both are drawn whole
// (vertical videos too) over a blurred copy of the poster.

const SKIP = 10; // seconds for the ±10 buttons and the arrow keys
const HIDE_DELAY = 2500; // ms without moving the pointer before the bar hides

function MediaPlayer({ src, title, poster, language, eager = false, logoPoster = false }) {
  const id = useId();
  const isAudio = isAudioFile(src);
  const playSrc = isAudio ? audioDeliveryUrl(src) : src;
  const tr = (key) => t(language, `video.${key}`);

  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const progressRef = useRef(null);
  const playButtonRef = useRef(null);
  const hideTimer = useRef(null);
  const overControls = useRef(false); // pointer over the bar
  const lastPointer = useRef('mouse');

  const [started, setStarted] = useState(false); // played at least once
  const [paused, setPaused] = useState(true);
  const [hasFrames, setHasFrames] = useState(false); // video: first frame shown
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsShown, setControlsShown] = useState(true);
  const [seeking, setSeeking] = useState(false);

  const pause = useCallback(() => mediaRef.current?.pause(), []);

  const play = () => {
    pauseOtherPlayers(id);
    // Called inside the click, so the browser lets it play with sound.
    mediaRef.current?.play().catch(() => {});
    setStarted(true);
  };

  const togglePlay = () => (mediaRef.current?.paused ? play() : pause());

  const seekTo = (seconds) => {
    const media = mediaRef.current;
    if (!media || !Number.isFinite(media.duration)) return;
    media.currentTime = Math.min(Math.max(seconds, 0), media.duration);
    setTime(media.currentTime);
  };

  const skip = (delta) => seekTo((mediaRef.current?.currentTime || 0) + delta);

  const setMediaVolume = (value) => {
    const media = mediaRef.current;
    if (!media) return;
    media.volume = value;
    media.muted = value === 0;
  };

  const toggleMute = () => {
    const media = mediaRef.current;
    if (!media) return;
    if (media.muted || media.volume === 0) {
      media.muted = false;
      if (media.volume === 0) media.volume = 1;
    } else {
      media.muted = true;
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (rootRef.current?.requestFullscreen) rootRef.current.requestFullscreen().catch(() => {});
    else mediaRef.current?.webkitEnterFullscreen?.(); // iPhone: native fullscreen player
  };

  // Show the bar, and hide it again after a while without moving the pointer,
  // but never from under the pointer: a click on a hidden button would reach
  // the video instead (and pause it).
  const showControls = useCallback(() => {
    setControlsShown(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!overControls.current) setControlsShown(false);
    }, HIDE_DELAY);
  }, []);

  const onControlsPointerEnter = () => {
    overControls.current = true;
  };

  const onControlsPointerLeave = () => {
    overControls.current = false;
    showControls(); // counts from here
  };

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  // Once started: take part in "one at a time" and pause when out of view.
  useEffect(() => {
    if (!started) return undefined;
    playButtonRef.current?.focus({ preventScroll: true });
    const unregister = registerPlayer(id, pause);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(rootRef.current);
    return () => {
      unregister();
      observer.disconnect();
    };
  }, [started, id, pause]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Keep the UI in sync with the media element.
  const sync = () => {
    const media = mediaRef.current;
    if (!media) return;
    setPaused(media.paused);
    setTime(media.currentTime);
    setDuration(Number.isFinite(media.duration) ? media.duration : 0);
    setVolume(media.volume);
    setMuted(media.muted);
    const ranges = media.buffered;
    setBuffered(ranges.length ? ranges.end(ranges.length - 1) : 0);
  };

  const mediaEvents = {
    onPlay: () => {
      pauseOtherPlayers(id); // also when resumed from the keyboard
      setStarted(true);
      sync();
      showControls();
    },
    onPlaying: () => setHasFrames(true),
    onPause: sync,
    onEnded: sync,
    onTimeUpdate: sync,
    onDurationChange: sync,
    onLoadedMetadata: sync,
    onProgress: sync,
    onSeeked: sync,
    onVolumeChange: sync,
  };

  // Progress bar: click or drag to seek.
  const timeAt = (clientX) => {
    const rect = progressRef.current.getBoundingClientRect();
    return Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1) * duration;
  };

  const onProgressPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setSeeking(true);
    seekTo(timeAt(event.clientX));
  };

  const onProgressPointerMove = (event) => {
    if (seeking) seekTo(timeAt(event.clientX));
  };

  const onProgressPointerUp = (event) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    setSeeking(false);
    showControls();
  };

  const onProgressKeyDown = (event) => {
    const actions = {
      ArrowLeft: () => skip(-SKIP),
      ArrowDown: () => skip(-SKIP),
      ArrowRight: () => skip(SKIP),
      ArrowUp: () => skip(SKIP),
      Home: () => seekTo(0),
      End: () => seekTo(duration),
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    event.stopPropagation();
    actions[event.key]();
    showControls();
  };

  // Keyboard shortcuts while the focus is inside the player.
  const onKeyDown = (event) => {
    if (!started || event.target.tagName === 'INPUT' || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if ((key === ' ' && event.target.tagName !== 'BUTTON') || key === 'k') togglePlay();
    else if (key === 'arrowleft' || key === 'j') skip(-SKIP);
    else if (key === 'arrowright' || key === 'l') skip(SKIP);
    else if (key === 'm') toggleMute();
    else if (key === 'f' && !isAudio) toggleFullscreen();
    else return;
    event.preventDefault();
    showControls();
  };

  // A tap on a touch screen with the bar hidden only brings the bar back.
  const onSurfaceClick = () => {
    if (lastPointer.current === 'touch' && !controlsShown && !paused) showControls();
    else togglePlay();
  };

  const onPointerLeave = () => {
    if (mediaRef.current?.paused) return;
    clearTimeout(hideTimer.current);
    setControlsShown(false);
  };

  const percent = (value) => (duration ? Math.min((value / duration) * 100, 100) : 0);
  const barHidden = !paused && !controlsShown && !seeking;
  const silent = muted || volume === 0;
  const volumeIcon = silent ? 'bi-volume-mute-fill' : volume < 0.5 ? 'bi-volume-down-fill' : 'bi-volume-up-fill';
  const loading = eager ? 'eager' : 'lazy';
  const posterImage = cardImage(poster);

  const classes = ['media-player'];
  if (logoPoster) classes.push('media-player-logo');
  if (started && barHidden) classes.push('is-idle');

  return (
    <div
      ref={rootRef}
      className={classes.join(' ')}
      onPointerMove={started ? showControls : undefined}
      onPointerLeave={started ? onPointerLeave : undefined}
      onKeyDown={onKeyDown}
    >
      {poster && !logoPoster && <img className="media-player-backdrop" {...posterImage} alt="" loading={loading} />}
      {poster && (isAudio || !hasFrames) && (
        <img className="media-player-poster" {...posterImage} alt="" loading={loading} />
      )}

      {isAudio ? (
        <audio ref={mediaRef} src={playSrc} preload="none" {...mediaEvents} />
      ) : (
        <video ref={mediaRef} src={playSrc} preload="none" playsInline aria-label={title} {...mediaEvents} />
      )}

      {started ? (
        <div
          className="media-player-surface"
          aria-hidden="true"
          onPointerDown={(event) => { lastPointer.current = event.pointerType; }}
          onClick={onSurfaceClick}
        >
          {paused && <PlayIcon />}
        </div>
      ) : (
        <button type="button" className="video-facade-overlay" onClick={play} aria-label={`${tr('play')}: ${title}`}>
          <PlayIcon />
        </button>
      )}

      {started && (
        <div
          className={`media-controls${barHidden ? ' is-hidden' : ''}`}
          onPointerEnter={onControlsPointerEnter}
          onPointerLeave={onControlsPointerLeave}
        >
          <div
            ref={progressRef}
            className={`media-progress${seeking ? ' is-seeking' : ''}`}
            role="slider"
            tabIndex={0}
            aria-label={tr('progress')}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${formatTime(time)} ${tr('of')} ${formatTime(duration)}`}
            onPointerDown={onProgressPointerDown}
            onPointerMove={onProgressPointerMove}
            onPointerUp={onProgressPointerUp}
            onPointerCancel={onProgressPointerUp}
            onKeyDown={onProgressKeyDown}
          >
            <div className="media-progress-track">
              <div className="media-progress-buffered" style={{ width: `${percent(buffered)}%` }} />
              <div className="media-progress-played" style={{ width: `${percent(time)}%` }} />
            </div>
          </div>

          <button ref={playButtonRef} type="button" className="media-btn" onClick={togglePlay} aria-label={paused ? tr('play') : tr('pause')}>
            <i className={`bi ${paused ? 'bi-play-fill' : 'bi-pause-fill'}`} aria-hidden="true"></i>
          </button>
          <button type="button" className="media-btn media-skip" onClick={() => skip(-SKIP)} aria-label={tr('back10')}>
            <i className="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
            <span aria-hidden="true">{SKIP}</span>
          </button>
          <button type="button" className="media-btn media-skip" onClick={() => skip(SKIP)} aria-label={tr('forward10')}>
            <i className="bi bi-arrow-clockwise" aria-hidden="true"></i>
            <span aria-hidden="true">{SKIP}</span>
          </button>
          <div className="media-volume">
            <button type="button" className="media-btn" onClick={toggleMute} aria-label={silent ? tr('unmute') : tr('mute')}>
              <i className={`bi ${volumeIcon}`} aria-hidden="true"></i>
            </button>
            <input
              type="range"
              className="media-volume-slider"
              min="0"
              max="1"
              step="0.05"
              value={muted ? 0 : volume}
              style={{ '--volume': `${(muted ? 0 : volume) * 100}%` }}
              onChange={(event) => setMediaVolume(Number(event.target.value))}
              aria-label={tr('volume')}
            />
          </div>
          <span className="media-time">
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <span className="media-spacer"></span>
          {!isAudio && (
            <button
              type="button"
              className="media-btn"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? tr('exitFullscreen') : tr('fullscreen')}
            >
              <i className={`bi ${fullscreen ? 'bi-fullscreen-exit' : 'bi-fullscreen'}`} aria-hidden="true"></i>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default MediaPlayer;
