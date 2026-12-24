import { useSyncExternalStore } from "react";
import { buildSampleBookings, upgradeSampleDelay } from "@/data/sampleBookings";
import { SAVED_RECEIVERS } from "@/data/savedReceivers";
import type { Booking, CargoForm, Documents, Draft, ReceiverForm, SearchForm, User } from "./types";

interface Store<T> {
  get: () => T;
  set: (value: T) => void;
  subscribe: (listener: () => void) => () => void;
  serverValue: () => T;
  reset: () => void;
}

/** A value kept in localStorage. It is read in the browser only; the server renders `fallback`. */
function createStore<T>(key: string, fallback: T, seed?: () => T, upgrade?: (value: T) => T): Store<T> {
  let cache = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  function write(value: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the value still lives in memory.
    }
  }

  function get(): T {
    if (!loaded) {
      loaded = true;
      try {
        const raw = window.localStorage.getItem(key);
        if (raw !== null) {
          cache = JSON.parse(raw) as T;
          if (upgrade) {
            cache = upgrade(cache);
            write(cache);
          }
        }
        else if (seed) {
          cache = seed();
          write(cache);
        }
      } catch {
        cache = fallback;
      }
    }
    return cache;
  }

  function set(value: T) {
    cache = value;
    loaded = true;
    write(value);
    listeners.forEach((listener) => listener());
  }

  return {
    get,
    set,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    serverValue: () => fallback,
    reset() {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // ignore
      }
      loaded = false;
      cache = fallback;
      get();
      listeners.forEach((listener) => listener());
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.serverValue);
}

export const EMPTY_SEARCH: SearchForm = { pol: "", pod: "", movement: "", readyDate: "" };
export const EMPTY_CARGO: CargoForm = { commodity: "", packaging: "", packages: "", netWeight: "", grossWeight: "", temperature: "", ventilation: "", remarks: "" };
export const EMPTY_RECEIVER: ReceiverForm = { consigneeName: "", address: "", country: "", contactPerson: "", phone: "", email: "", notifyParty: "" };
export const EMPTY_DOCUMENTS: Documents = {
  invoice: { fileName: "", later: false },
  packingList: { fileName: "", later: false },
  phyto: { fileName: "", later: false },
  coo: { fileName: "", later: false },
};
const NO_BOOKINGS: Booking[] = [];
const NO_RECEIVERS: ReceiverForm[] = [];

export const authStore = createStore<User | null>("freshreefer.user", null);
export const searchStore = createStore<SearchForm>("freshreefer.search", EMPTY_SEARCH);
export const draftStore = createStore<Draft | null>("freshreefer.draft", null);
export const bookingsStore = createStore<Booking[]>("freshreefer.bookings", NO_BOOKINGS, () => buildSampleBookings(new Date()), upgradeSampleDelay);
export const receiversStore = createStore<ReceiverForm[]>("freshreefer.receivers", NO_RECEIVERS, () => SAVED_RECEIVERS);

export function updateDraft(patch: Partial<Draft>) {
  const draft = draftStore.get();
  if (draft) draftStore.set({ ...draft, ...patch });
}

export function saveBooking(booking: Booking) {
  const list = bookingsStore.get();
  const exists = list.some((b) => b.ref === booking.ref);
  bookingsStore.set(exists ? list.map((b) => (b.ref === booking.ref ? booking : b)) : [booking, ...list]);
}

export function rememberReceiver(receiver: ReceiverForm) {
  const list = receiversStore.get();
  if (list.some((r) => r.consigneeName.trim().toLowerCase() === receiver.consigneeName.trim().toLowerCase())) return;
  receiversStore.set([...list, receiver]);
}

export function resetDemoData() {
  searchStore.reset();
  draftStore.reset();
  bookingsStore.reset();
  receiversStore.reset();
}
