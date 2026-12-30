import React from 'react';
import { Text as RNText } from 'react-native';
import { Button } from '@ds/ui';

/**
 * Compile-Time Accessibility Guard Demo
 *
 * When a Kipu developer uses `<Button iconOnly />` WITHOUT `accessibilityLabel`,
 * strict TypeScript fails the build BEFORE code review — verified below with `@ts-expect-error`.
 */
export function A11yCompileGuardDemo() {
  return (
    <>
      {/* Valid — passes VoiceOver & TalkBack accessibility contract */}
      <Button
        iconOnly
        icon={<RNText>✕</RNText>}
        accessibilityLabel="Cerrar"
        onPress={() => {}}
      />

      {/* @ts-expect-error Missing required accessibilityLabel on icon-only Button */}
      <Button iconOnly icon={<RNText>✕</RNText>} onPress={() => {}} />
    </>
  );
}
