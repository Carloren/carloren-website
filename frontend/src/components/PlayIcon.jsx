// Cyan round play button shown over video thumbnails.
function PlayIcon() {
  return (
    <span className="video-facade-play" aria-hidden="true">
      {/* Triangle centred on its centroid, so it looks centred in the circle */}
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" focusable="false">
        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.98-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
      </svg>
    </span>
  );
}

export default PlayIcon;
