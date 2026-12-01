import { Platform } from 'react-native';

// What the iOS build leaves out to pass App Store review. Android and web show it all.
const IS_IOS = Platform.OS === 'ios';

// Plans are paid outside the app (GCash, bank transfer). Guideline 3.1.1 doesn't
// allow prices, upgrade buttons or payment details for that on iOS, so there the
// app only shows the shop's plan and its status.
export const SHOWS_BILLING = !IS_IOS;

// The website's signup shows the plans' prices (3.1.1), and creating accounts from
// the app would also require deleting them in the app (5.1.1(v)).
export const SHOWS_SIGNUP = !IS_IOS;

// The Staff, Driver and Admin app links go to Google Play, which an iOS app shouldn't
// point to (2.3.10). The links still go in the login text the owner shares, since
// that's read on the staff's own (Android) device.
export const SHOWS_PLAY_STORE_LINKS = !IS_IOS;

// Adds the "Upgrade to …" nudge to a plan-limit message where billing is shown.
export function withUpgradeHint(message: string, hint: string): string {
  return SHOWS_BILLING ? `${message} ${hint}` : message;
}
