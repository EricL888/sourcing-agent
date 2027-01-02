const ATTR_KEY = 'dhd_attribution_v1';
const CURR_PAGE_KEY = 'dhd_curr_page';
const PREV_PAGE_KEY = 'dhd_prev_page';
const CLICK_KEYS = ['gclid', 'fbclid', 'msclkid', 'ttclid'] as const;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type Attribution = {
  first_landing_page: string;
  first_referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  ad_click_id: string;
};

export const getCurrentRoute = (): string => `${location.pathname}${location.search}`;

export const captureAttribution = (): Attribution => {
  const fallback: Attribution = {
    first_landing_page: getCurrentRoute(),
    first_referrer: document.referrer || '',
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
