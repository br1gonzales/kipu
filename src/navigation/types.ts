/**
 * Navigation Contracts Live Inside Kipu — NEVER Inside @ds/ui!
 * Keeping React Navigation out of the shared Design System lets any host app
 * (React Navigation, Expo Router, or Storybook RN) reuse the same 45 components cleanly.
 */
export type KipuStackParamList = {
  TransferNote: { recipientName: string };
  Receipt: { recipientName: string; sanitizedNoteHtml: string };
};
