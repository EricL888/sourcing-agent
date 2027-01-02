const ATTR_KEY = 'dhd_attribution_v1';
const FIRST_TOUCH_KEY = 'dhd_first_touch_v1';
const FIRST_TOUCH_TTL_MS = 90 * 24 * 60 * 60 * 1000;
const CURR_PAGE_KEY = 'dhd_curr_page';
const PREV_PAGE_KEY = 'dhd_prev_page';
const GEO_KEY = 'dhd_geo';
const CLICK_KEYS = ['gclid', 'fbclid', 'msclkid', 'ttclid'] as const;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type Attribution = {
  first_landing_page: string;
  first_referrer: string;
  first_seen_at: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  ad_click_id: string;
};

type FirstTouchRecord = Attribution & {
  expires_at: number;
};

type ConsentBridge = {
  ready?: Promise<boolean>;
  isPersistentAllowed?: () => boolean;
  geo?: () => Promise<string>;
};

let lifecycleBound = false;

const getConsentBridge = (): ConsentBridge | undefined =>
  (window as unknown as { __dhdConsent?: ConsentBridge }).__dhdConsent;

const isPersistentAllowed = (): boolean => Boolean(getConsentBridge()?.isPersistentAllowed?.());

const todayIsoDate = (): string => new Date().toISOString().slice(0, 10);

const getExternalReferrer = (): string => {
  if (!document.referrer) return '';
  try {
    return new URL(document.referrer).origin === location.origin ? '' : document.referrer;
  } catch {
    return '';
  }
};

const readFirstTouch = (): FirstTouchRecord | null => {
  if (!isPersistentAllowed()) return null;
  try {
    const raw = localStorage.getItem(FIRST_TOUCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FirstTouchRecord>;
    if (!parsed || typeof parsed.expires_at !== 'number' || Date.now() > parsed.expires_at) {
      localStorage.removeItem(FIRST_TOUCH_KEY);
      return null;
    }
    return {
      first_landing_page: parsed.first_landing_page || '',
      first_referrer: parsed.first_referrer || '',
      first_seen_at: parsed.first_seen_at || '',
      utm_source: parsed.utm_source || '',
      utm_medium: parsed.utm_medium || '',
      utm_campaign: parsed.utm_campaign || '',
      utm_term: parsed.utm_term || '',
      utm_content: parsed.utm_content || '',
      ad_click_id: parsed.ad_click_id || '',
      expires_at: parsed.expires_at,
    };
  } catch {
    return null;
  }
};

const writeFirstTouchIfMissing = (attr: Attribution): void => {
  if (!isPersistentAllowed()) return;
  if (readFirstTouch()) return;
  try {
    const record: FirstTouchRecord = {
      ...attr,
      first_seen_at: attr.first_seen_at || todayIsoDate(),
      expires_at: Date.now() + FIRST_TOUCH_TTL_MS,
    };
    localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(record));
  } catch {
    // ignore storage errors
  }
};

const clearFirstTouch = (): void => {
  try {
    localStorage.removeItem(FIRST_TOUCH_KEY);
  } catch {
    // ignore storage errors
  }
};

export const getCurrentRoute = (): string => `${location.pathname}${location.search}`;

const readAndUpdateSessionAttribution = (): Attribution => {
  const fallback: Attribution = {
    first_landing_page: getCurrentRoute(),
    first_referrer: getExternalReferrer(),
    first_seen_at: todayIsoDate(),
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    ad_click_id: '',
  };

  try {
    const raw = sessionStorage.getItem(ATTR_KEY);
    const saved: Attribution = raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
    const params = new URLSearchParams(location.search);

    if (UTM_KEYS.some((k) => Boolean(params.get(k)))) {
      UTM_KEYS.forEach((k) => {
        saved[k] = params.get(k) || '';
      });
    }

    for (const ck of CLICK_KEYS) {
      const val = params.get(ck);
      if (val) {
        saved.ad_click_id = `${ck}:${val}`;
        break;
      }
    }

    sessionStorage.setItem(ATTR_KEY, JSON.stringify(saved));
    return saved;
  } catch {
    return fallback;
  }
};

export const captureAttribution = (): Attribution => {
  const sessionAttr = readAndUpdateSessionAttribution();
  writeFirstTouchIfMissing(sessionAttr);

  const firstTouch = readFirstTouch();
  if (!firstTouch) return sessionAttr;

  return {
    first_landing_page: firstTouch.first_landing_page || sessionAttr.first_landing_page,
    first_referrer: firstTouch.first_referrer || sessionAttr.first_referrer,
    first_seen_at: firstTouch.first_seen_at || sessionAttr.first_seen_at,
    utm_source: sessionAttr.utm_source || firstTouch.utm_source,
    utm_medium: sessionAttr.utm_medium || firstTouch.utm_medium,
    utm_campaign: sessionAttr.utm_campaign || firstTouch.utm_campaign,
    utm_term: sessionAttr.utm_term || firstTouch.utm_term,
    utm_content: sessionAttr.utm_content || firstTouch.utm_content,
    ad_click_id: sessionAttr.ad_click_id || firstTouch.ad_click_id,
  };
};

export const recordCurrentRoute = (): void => {
  const currentRoute = getCurrentRoute();
  try {
    const storedCurrent = sessionStorage.getItem(CURR_PAGE_KEY);
    if (storedCurrent && storedCurrent !== currentRoute) {
      sessionStorage.setItem(PREV_PAGE_KEY, storedCurrent);
    }
    sessionStorage.setItem(CURR_PAGE_KEY, currentRoute);
  } catch {
    // ignore storage errors
  }
};

export const getPreviousPage = (): string => {
  try {
    return sessionStorage.getItem(PREV_PAGE_KEY) || document.referrer || '';
  } catch {
    return document.referrer || '';
  }
};

export const trackNavigationContext = (): Attribution => {
  recordCurrentRoute();
  return captureAttribution();
};

const normalizeCountry = (raw: string | null | undefined): string => {
  const code = String(raw || '')
    .trim()
    .toUpperCase();
  return /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : '';
};

export const getCachedVisitorCountry = (): string => {
  try {
    return normalizeCountry(sessionStorage.getItem(GEO_KEY));
  } catch {
    return '';
  }
};

export const getVisitorCountry = async (): Promise<string> => {
  const cached = getCachedVisitorCountry();
  if (cached) return cached;

  try {
    const bridge = getConsentBridge();
    if (bridge?.geo) {
      return normalizeCountry(await bridge.geo());
    }
    const res = await fetch('/geo', { cache: 'no-store' });
    if (!res.ok) return '';
    const text = String(await res.text())
      .trim()
      .toUpperCase();
    const code = /^[A-Z]{2}$/.test(text) ? text : 'XX';
    sessionStorage.setItem(GEO_KEY, code);
    return normalizeCountry(code);
  } catch {
    return '';
  }
};

export const initAttributionLifecycle = (): void => {
  if (lifecycleBound) return;
  lifecycleBound = true;

  getConsentBridge()?.ready?.then(() => {
    if (isPersistentAllowed()) {
      writeFirstTouchIfMissing(readAndUpdateSessionAttribution());
    }
  });

  document.addEventListener('dhd:consent-change', (e) => {
    const value = (e as CustomEvent<{ value?: string }>).detail?.value;
    if (value === 'granted') {
      writeFirstTouchIfMissing(readAndUpdateSessionAttribution());
    } else if (value === 'denied') {
      clearFirstTouch();
    }
  });
};
