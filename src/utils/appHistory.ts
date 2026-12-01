export type NexusRoute =
  | 'menu'
  | 'dish'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'pwa-guide'
  | 'admin';

type RouteListener = (route: NexusRoute) => void;

const listeners = new Set<RouteListener>();
const suppressTimers: number[] = [];
let initialized = false;

function getCurrentRouteFromState(state: unknown): NexusRoute {
  if (
    state &&
    typeof state === 'object' &&
    'nexusRoute' in state &&
    typeof (state as { nexusRoute?: unknown }).nexusRoute === 'string'
  ) {
    return (state as { nexusRoute: NexusRoute }).nexusRoute;
  }
  return 'menu';
}

function handlePopState(event: PopStateEvent) {
  if (suppressTimers.length > 0) {
    const timer = suppressTimers.shift();
    if (timer !== undefined) {
      window.clearTimeout(timer);
    }
    return;
  }
  const route = getCurrentRouteFromState(event.state);
  listeners.forEach((listener) => listener(route));
}

export function initAppHistory(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  if (!window.history.state || !('nexusRoute' in window.history.state)) {
    const existing =
      window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};
    window.history.replaceState({ ...existing, nexusRoute: 'menu' }, '');
  }

  window.addEventListener('popstate', handlePopState);
}

export function subscribeAppHistory(listener: RouteListener): () => void {
  initAppHistory();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function pushNexusRoute(route: Exclude<NexusRoute, 'menu'>): void {
  if (typeof window === 'undefined') return;
  initAppHistory();
  if (getCurrentRouteFromState(window.history.state) === route) return;
  window.history.pushState({ nexusRoute: route }, '');
}

export function replaceNexusRoute(route: NexusRoute): void {
  if (typeof window === 'undefined') return;
  initAppHistory();
  const existing =
    window.history.state && typeof window.history.state === 'object'
      ? window.history.state
      : {};
  window.history.replaceState({ ...existing, nexusRoute: route }, '');
}

export function popNexusRouteIfActive(
  routes: Exclude<NexusRoute, 'menu'> | Array<Exclude<NexusRoute, 'menu'>>
): void {
  if (typeof window === 'undefined') return;
  const current = getCurrentRouteFromState(window.history.state);
  const targets = Array.isArray(routes) ? routes : [routes];
  if (!targets.includes(current as Exclude<NexusRoute, 'menu'>)) return;

  const timerId = window.setTimeout(() => {
    const idx = suppressTimers.indexOf(timerId);
    if (idx !== -1) {
      suppressTimers.splice(idx, 1);
    }
  }, 300);
  suppressTimers.push(timerId);
  window.history.back();
}
