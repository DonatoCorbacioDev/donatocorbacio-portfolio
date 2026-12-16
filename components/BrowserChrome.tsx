// The top bar of a browser window, drawn around BCM screenshots.
export function BrowserChrome() {
  return (
    <div className="chrome" aria-hidden="true">
      <i />
      <i />
      <i />
      <span className="url">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
          <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
        </svg>
        bcm.donatocorbacio.dev
      </span>
    </div>
  );
}
