import type { SpecialtyId } from '../config/clinic';

export type BookingSpecialty = SpecialtyId | 'general';
export const PREFILL_EVENT = 'dyc:prefill';
export const OPEN_TOUR_EVENT = 'dyc:open-tour';

/** Preselects a specialty in the booking form (the link itself still scrolls to #booking). */
export function prefillSpecialty(specialty: BookingSpecialty) {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { specialty } }));
}

export function openTour() {
  window.dispatchEvent(new CustomEvent(OPEN_TOUR_EVENT));
}
