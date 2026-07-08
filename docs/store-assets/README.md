# Chrome Web Store Assets

Generate screenshots and promo images from the source HTML:

```bash
node scripts/generate-store-assets.mjs
```

The script uses local Chrome in headless mode. Override the executable if needed:

```bash
CHROME_PATH="/path/to/Chrome" node scripts/generate-store-assets.mjs
```

## Generated Files

Screenshots, `1280x800`:

- `screenshots/01-page-translation.png`
- `screenshots/02-selection-translation.png`
- `screenshots/03-provider-settings.png`
- `screenshots/04-site-rules.png`
- `screenshots/05-input-translation.png`

Promo images:

- `promo/small-promo-440x280.png`
- `promo/marquee-promo-1400x560.png`

## Store Order

1. Page translation in place
2. Selection translation card
3. BYOK provider settings
4. Site Rules region selection
5. Triple-space input translation

The source file is `source/store-assets.html`. Keep text short and verify the generated PNGs after any product UI or brand changes.
