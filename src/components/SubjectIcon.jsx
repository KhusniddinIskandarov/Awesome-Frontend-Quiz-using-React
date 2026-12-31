/* eslint-disable react/prop-types -- Props come from the bundled quiz data. */
export default function SubjectIcon({name, size = 26}) {
  const paths = {
    HTML: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/></>,
    CSS: <><path d="M12 3c-4.5 0-8.5 3.3-8.5 8 0 4.7 3.5 8 7.5 8h1.3c1.3 0 2-1.4 1.3-2.4-.8-1.2-.1-2.6 1.3-2.6h2.5c2.3 0 3.1-2.1 3.1-4.1C20.5 5.9 16.4 3 12 3Z"/><path d="M8 10h.01M11 7h.01M15 7.5h.01M17 11h.01" strokeWidth="3"/></>,
    JavaScript: <><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M11 8v7c0 2-1 3-3 3m10-8c-1-2-5-2-5 1 0 2 5 2 5 5 0 3-4 3-6 1"/></>,
    Accessibility: <><circle cx="12" cy="5" r="2"/><path d="M4 9l8 2 8-2m-8 2v4m0 0-4 6m4-6 4 6"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    back: <path d="M20 12H5m6-6-6 6 6 6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
    moon: <path d="M20 15a8.5 8.5 0 0 1-11-11A8.5 8.5 0 1 0 20 15Z"/>,
    check: <path d="m4 12 5 5L20 6"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    mark: <><path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.mark}</svg>;
}
