/**
 * Owner / manager shown in the "Who runs the shops" block on /about.
 *
 * The block renders only when both `name` and `bio` are filled in. Write real, first-hand
 * facts only; leave a field empty rather than guess.
 */

// TODO(owner): add the owner's photo. Save it as public/owner.webp (square, about 600×600)
// and set `photo: '/owner.webp'` below; aboutPage.js shows it when it is set.

/** @type {{ name: string, role: string, bio: string, photo?: string }} */
export const OWNER = {
  // TODO(owner): full name as you want it shown, e.g. the person who runs New Way day to day
  name: '',
  // TODO(owner): role, e.g. "Owner" or "Manager, New Way F-10"
  role: '',
  // TODO(owner): two or three sentences in your own words (how long in the business, what you check yourself)
  bio: '',
};

/** The owner profile when it is filled in, otherwise null (the section is skipped). */
export function getOwnerProfile(owner = OWNER) {
  if (!String(owner.name || '').trim() || !String(owner.bio || '').trim()) return null;
  return owner;
}
