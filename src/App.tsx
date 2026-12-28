import React, { useState } from 'react';
import type { BrandId, ThemeMode } from '@ds/tokens';
import { ThemeProvider } from '@ds/ui';
import { TransferNoteScreen } from './screens/TransferNoteScreen.tsx';

const BRANDS: BrandId[] = ['brand-a', 'brand-b', 'brand-c'];

/**
 * Kipu Host App Entry Point
 * Owns brand/mode state, navigation, API calls, and native peerDependencies.
 */
export function App() {
  const [brandIndex, setBrandIndex] = useState<number>(0);
  const [mode, setMode] = useState<ThemeMode>('light');

  const activeBrand: BrandId = BRANDS[brandIndex % BRANDS.length] ?? 'brand-a';

  return (
    <ThemeProvider brand={activeBrand} mode={mode}>
      <TransferNoteScreen
        recipientName="Romina Avalos"
        activeBrand={activeBrand}
        activeMode={mode}
        onCycleBrand={() => setBrandIndex((i) => i + 1)}
        onToggleMode={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}
        onSubmitReceipt={({ recipientName, amount, sanitizedNoteHtml }) => {
          // Product logic stays strictly inside Kipu (never inside @ds/ui)
          void recipientName;
          void amount;
          void sanitizedNoteHtml;
        }}
      />
    </ThemeProvider>
  );
}
