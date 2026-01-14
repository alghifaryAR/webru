#!/usr/bin/env node

/**
 * Script to add PreviewBuyButton to all template preview pages
 * Run with: node scripts/add-preview-buttons.js
 */

const fs = require('fs');
const path = require('path');

// Template data with prices
const templateData = {
  'sea-adventure': { name: 'Sea Adventure', price: 349000, originalPrice: 699000 },
  'neubrutalism-pop': { name: 'Neubrutalism Pop', price: 299000, originalPrice: 599000 },
  'midnight-groove': { name: 'Midnight Groove', price: 349000, originalPrice: 699000 },
  'elegant-gold': { name: 'Elegant Gold', price: 399000, originalPrice: 799000 },
  'minimalist-white': { name: 'Minimalist White', price: 249000, originalPrice: 499000 },
  'romantic-rose': { name: 'Romantic Rose', price: 299000, originalPrice: 599000 },
  'pastel-dreams': { name: 'Pastel Dreams', price: 299000, originalPrice: 599000 },
  'garden-party': { name: 'Garden Party', price: 329000, originalPrice: 659000 },
  'modern-geometric': { name: 'Modern Geometric', price: 279000, originalPrice: 559000 },
  'tropical-punch': { name: 'Tropical Punch', price: 299000, originalPrice: 599000 },
  'purple-haze': { name: 'Purple Haze', price: 349000, originalPrice: 699000 },
  'neon-city': { name: 'Neon City', price: 379000, originalPrice: 759000 },
  'electric-blue': { name: 'Electric Blue', price: 299000, originalPrice: 599000 },
  'retro-vibes': { name: 'Retro Vibes', price: 279000, originalPrice: 559000 },
  'candy-crush': { name: 'Candy Crush', price: 249000, originalPrice: 499000 },
  'coral-reef': { name: 'Coral Reef', price: 299000, originalPrice: 599000 },
  'sunshine-yellow': { name: 'Sunshine Yellow', price: 279000, originalPrice: 559000 },
};

const previewDir = path.join(__dirname, '..', 'app', 'preview');

// Get all template directories
const templates = fs.readdirSync(previewDir).filter(dir => {
  const stat = fs.statSync(path.join(previewDir, dir));
  return stat.isDirectory();
});

console.log(`Found ${templates.length} template directories\n`);

templates.forEach(template => {
  const pagePath = path.join(previewDir, template, 'page.js');
  
  if (!fs.existsSync(pagePath)) {
    console.log(`⚠️  Skipping ${template}: page.js not found`);
    return;
  }

  let content = fs.readFileSync(pagePath, 'utf8');
  
  // Skip if already has PreviewBuyButton
  if (content.includes('PreviewBuyButton')) {
    console.log(`✓  ${template}: Already has PreviewBuyButton`);
    return;
  }

  const data = templateData[template] || { 
    name: template.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    price: 299000, 
    originalPrice: 599000 
  };

  // Add import
  const importStatement = `import PreviewBuyButton from '@/app/components/PreviewBuyButton';`;
  
  // Find where to add import (after last import)
  const importRegex = /^import .+?;$/gm;
  let lastImportMatch;
  let match;
  while ((match = importRegex.exec(content)) !== null) {
    lastImportMatch = match;
  }
  
  if (lastImportMatch) {
    const insertPos = lastImportMatch.index + lastImportMatch[0].length;
    content = content.substring(0, insertPos) + '\n' + importStatement + content.substring(insertPos);
  }

  // Add PreviewBuyButton before the closing </div> of the main container
  const buyButtonJSX = `
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="${template}"
        templateName="${data.name}"
        price={${data.price}}
        originalPrice={${data.originalPrice}}
      />`;

  // Find the last </div> before return end
  // Look for pattern: </div>\n  );\n}
  const endPattern = /(<\/div>)\s*(\n\s*\);?\s*\n\}?\s*$)/;
  
  if (endPattern.test(content)) {
    content = content.replace(endPattern, `${buyButtonJSX}\n    </div>$2`);
    fs.writeFileSync(pagePath, content, 'utf8');
    console.log(`✅ ${template}: Added PreviewBuyButton`);
  } else {
    console.log(`❌ ${template}: Could not find insertion point`);
  }
});

console.log('\n✨ Done!');
