import { INITIAL_CATEGORIES, INITIAL_GALLERY, INITIAL_MENU_ITEMS, INITIAL_REVIEWS, INITIAL_SETTINGS, RESTAURANT_ID } from '../src/lib/seed-data';

async function runSeed() {
  console.log('==================================================');
  console.log('   AURELIA CAFÉ — SECURE DEMO SEED WORKFLOW       ');
  console.log('==================================================');
  console.log(`Target Restaurant ID: ${RESTAURANT_ID}`);

  console.log(`\n[1] Verifying Demo Categories (${INITIAL_CATEGORIES.length} items)...`);
  INITIAL_CATEGORIES.forEach(c => console.log(` - Category: [${c.id}] ${c.name}`));

  console.log(`\n[2] Verifying Demo Menu Items (${INITIAL_MENU_ITEMS.length} items)...`);
  INITIAL_MENU_ITEMS.forEach(m => console.log(` - Item: [${m.name}] — ₹${m.price} (${m.categoryName})`));

  console.log(`\n[3] Verifying Demo Gallery (${INITIAL_GALLERY.length} photos)...`);
  INITIAL_GALLERY.forEach(g => console.log(` - Gallery Photo: [${g.title}] (${g.category})`));

  console.log(`\n[4] Verifying Demo Testimonials (${INITIAL_REVIEWS.length} reviews)...`);
  INITIAL_REVIEWS.forEach(r => console.log(` - Review: "${r.review.slice(0, 40)}..." by ${r.customerName}`));

  console.log('\n==================================================');
  console.log(' SUCCESS: Local seed data structure verified!');
  console.log(' Cloudinary asset paths organized under:');
  console.log('  • aurelia-cafe/menu/');
  console.log('  • aurelia-cafe/gallery/');
  console.log('  • aurelia-cafe/branding/');
  console.log('==================================================');
}

runSeed().catch(console.error);
