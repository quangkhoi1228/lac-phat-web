/**
 * Re-run content migration from lacphat.com WP REST API + local SQL dump.
 * Usage: node scripts/migrate-from-wp.mjs
 *
 * Prefer the Python one-shot used in agent sessions for full parse;
 * this file documents sources and expected outputs under src/data/.
 */
console.log(`
Lac Phát content sources:
- Live API: https://www.lacphat.com/wp-json/wp/v2/{posts,pages,product,product_cat}
- SQL dump: lac-phat/deployment/0429/database/u782399525_db_lacph.20250318172245.sql

Outputs:
- src/data/products.json
- src/data/posts.json
- src/data/jobs.json
- src/data/videos.json
- src/data/pages.json
- src/data/company-copy.json
`);
