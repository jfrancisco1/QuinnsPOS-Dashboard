// lib/store-rules.ts reads Platform.OS when it loads, so each case loads it fresh.
function loadRules(os: 'ios' | 'android' | 'web'): typeof import('@/lib/store-rules') {
  let rules!: typeof import('@/lib/store-rules');
  jest.isolateModules(() => {
    jest.doMock('react-native', () => ({ Platform: { OS: os } }));
    rules = require('@/lib/store-rules');
  });
  return rules;
}

afterEach(() => {
  jest.dontMock('react-native');
});

describe('App Store rules', () => {
  it('hides billing, signup and Play Store links on iOS', () => {
    const { SHOWS_BILLING, SHOWS_SIGNUP, SHOWS_PLAY_STORE_LINKS, withUpgradeHint } = loadRules('ios');
    expect(SHOWS_BILLING).toBe(false);
    expect(SHOWS_SIGNUP).toBe(false);
    expect(SHOWS_PLAY_STORE_LINKS).toBe(false);
    expect(withUpgradeHint('Your plan allows up to 1 branch.', 'Upgrade to add more.')).toBe(
      'Your plan allows up to 1 branch.',
    );
  });

  it.each(['android', 'web'] as const)('shows them on %s', (os) => {
    const { SHOWS_BILLING, SHOWS_SIGNUP, SHOWS_PLAY_STORE_LINKS, withUpgradeHint } = loadRules(os);
    expect(SHOWS_BILLING).toBe(true);
    expect(SHOWS_SIGNUP).toBe(true);
    expect(SHOWS_PLAY_STORE_LINKS).toBe(true);
    expect(withUpgradeHint('Your plan allows up to 1 branch.', 'Upgrade to add more.')).toBe(
      'Your plan allows up to 1 branch. Upgrade to add more.',
    );
  });
});
