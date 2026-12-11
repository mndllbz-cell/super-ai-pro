/** Guests may send this many messages per trial session per day; nothing is saved. */
export const GUEST_MESSAGE_LIMIT = 20;
export const GUEST_MAX_CHARS = 4000;

export function guestCanSend(userMessagesSent: number): boolean {
  return userMessagesSent < GUEST_MESSAGE_LIMIT;
}
