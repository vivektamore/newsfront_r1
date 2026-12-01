const fs = require('fs');
const path = require('path');

function checkDir(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const f of files) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) {
      checkDir(full);
    } else if (f.name.endsWith('.tsx') || f.name.endsWith('.jsx')) {
      const content = fs.readFileSync(full, 'utf8');
      const hasClientHooks = /useState|useEffect|useRouter|usePathname|useSearchParams|onClick|onSubmit|onChange/.test(content);
      const isClient = content.trim().startsWith("'use client'") || content.trim().startsWith('"use client"');
      if (hasClientHooks && !isClient) {
        console.log('Missing "use client":', full);
        fs.writeFileSync(full, "'use client';\n\n" + content);
        console.log('Added "use client" to', full);
      }
    }
  }
}

checkDir('src/app');
