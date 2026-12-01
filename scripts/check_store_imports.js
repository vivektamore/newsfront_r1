const fs = require('fs');
const path = require('path');

function checkStoreImports(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const f of files) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) {
      checkStoreImports(full);
    } else if (f.name.endsWith('.tsx') || f.name.endsWith('.ts')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes("from '@/lib/store'") || content.includes('from "@/lib/store"')) {
        const isClient = content.trim().startsWith("'use client'") || content.trim().startsWith('"use client"');
        console.log((isClient ? '[CLIENT ERROR] ' : '[SERVER OK] ') + full);
      }
    }
  }
}

checkStoreImports('src/app');
checkStoreImports('src/components');
