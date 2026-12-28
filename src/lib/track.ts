// Our own visit counter (netlify/functions/hit.mts). It stores nothing on the
// visitor's device. Opening /stats marks the owner's browser so it is skipped.
export const OWNER_FLAG = 'gocoding-owner';

function send(data: Record<string, unknown>) {
  try {
    if (localStorage.getItem(OWNER_FLAG)) return;
  } catch {
    // Storage is blocked: count the visit as usual.
  }
  fetch('/api/hit', {
    method: 'POST',
    body: JSON.stringify({ path: window.location.pathname, ...data }),
    keepalive: true,
  }).catch(() => {});
}

function source(): string {
  const utm = new URLSearchParams(window.location.search).get('utm_source');
  if (utm) return utm;
  try {
    return new URL(document.referrer).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

let started = false;

export function trackView() {
  const from = started ? '' : source();
  const first = !started && from !== window.location.hostname.replace(/^www\./, '');
  started = true;
  send({ first, source: first ? from : '', mobile: window.innerWidth < 768 });
}

export function trackLead(form: string) {
  send({ form, mobile: window.innerWidth < 768 });
}
