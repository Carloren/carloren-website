// Audio and video files hosted on Cloudinary, played by MediaPlayer.
// (Audio is uploaded to Cloudinary as resource type "video".)

const MEDIA_FILE = /^https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/.+\.(mp4|webm|mov|mp3|m4a|aac|wav|ogg)$/i;
const AUDIO_FILE = /\.(mp3|m4a|aac|wav|ogg)$/i;

export const isMediaFile = (src) => MEDIA_FILE.test(src);

export const isAudioFile = (src) => AUDIO_FILE.test(src);

// Audio is delivered like Cloudinary's own player did: loudness normalised
// (e_volume:auto) and in the best format for each browser (f_auto:video,
// e.g. WebM/Opus in Chrome), which also halves the download.
export const audioDeliveryUrl = (src) =>
  src.replace('/video/upload/', '/video/upload/e_volume:auto/f_auto:video/').replace(AUDIO_FILE, '');

// 75 → "1:15"
export const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
