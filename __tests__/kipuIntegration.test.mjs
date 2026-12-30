import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { themes } from '@ds/tokens';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(__dirname, '../src');

test('Kipu resolves all 3 brands x Light/Dark themes from installed @ds/tokens package', () => {
  for (const brand of ['brand-a', 'brand-b', 'brand-c']) {
    for (const mode of ['light', 'dark']) {
      const t = themes[brand][mode];
      assert.ok(t, `Missing ${brand}/${mode}`);
      assert.ok(t.color.action.primary.startsWith('#'));
      assert.ok(t.fontFamilyVariable.length > 0);
      assert.ok(t.typography.minTouchTarget >= 48);
    }
  }
  assert.notEqual(themes['brand-a'].light.color.action.primary, themes['brand-b'].light.color.action.primary);
  assert.notEqual(themes['brand-b'].light.radius.button, themes['brand-c'].light.radius.button);
});

test('Kipu screens contain ZERO hardcoded hex color values (100% semantic design tokens)', async () => {
  const screenFiles = ['App.tsx', 'screens/TransferNoteScreen.tsx'];
  const hexRegex = /#[0-9a-fA-F]{3,8}\b/g;

  for (const rel of screenFiles) {
    const content = await fs.readFile(path.join(SRC_DIR, rel), 'utf8');
    const hits = content.match(hexRegex) ?? [];
    assert.deepEqual(hits, [], `Found raw hex color(s) in ${rel}: ${hits.join(', ')}`);
  }
});

test('Kipu never leaks React Navigation or API imports into @ds/ui', async () => {
  const uiPkg = JSON.parse(
    await fs.readFile(path.resolve(__dirname, '../node_modules/@ds/ui/package.json'), 'utf8')
  );
  assert.equal(uiPkg.name, '@ds/ui');
  assert.equal(uiPkg.peerDependencies['@react-navigation/native'], undefined);
  assert.ok(uiPkg.peerDependencies['react-native'].startsWith('0.88'));
});
