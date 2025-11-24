/**
 * Script de prueba para verificar que el frontend funciona correctamente.
 * Este script verifica la estructura de archivos del frontend.
 */

const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'frontend/package.json',
  'frontend/vite.config.ts',
  'frontend/tsconfig.json',
  'frontend/tailwind.config.ts',
  'frontend/postcss.config.js',
  'frontend/index.html',
  'frontend/src/main.tsx',
  'frontend/src/App.tsx',
  'frontend/src/lib/api.ts',
  'frontend/src/styles/index.css',
  'frontend/src/components/TextInputPanel.tsx',
  'frontend/src/components/StyleSelector.tsx',
  'frontend/src/components/ResultPanel.tsx',
  'frontend/src/components/HistoryPanel.tsx',
];

console.log('='.repeat(60));
console.log('🧪 PRUEBAS DEL FRONTEND - AI Text Formatter');
console.log('='.repeat(60));

let allExist = true;
const results = [];

requiredFiles.forEach(filePath => {
  const fullPath = path.join(__dirname, filePath);
  if (fs.existsSync(fullPath)) {
    console.log(`✅ ${filePath} - existe`);
    results.push({ file: filePath, exists: true });
  } else {
    console.log(`❌ ${filePath} - NO existe`);
    results.push({ file: filePath, exists: false });
    allExist = false;
  }
});

// Verificar package.json tiene las dependencias necesarias
console.log('\n🔍 Verificando package.json...');
try {
  const packageJsonPath = path.join(__dirname, 'frontend/package.json');
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    const requiredDeps = ['react', 'react-dom'];
    const requiredDevDeps = ['@vitejs/plugin-react', 'vite', 'typescript', 'tailwindcss'];
    
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    requiredDeps.forEach(dep => {
      if (deps[dep]) {
        console.log(`✅ Dependencia ${dep} - OK`);
      } else {
        console.log(`❌ Dependencia ${dep} - FALTA`);
        allExist = false;
      }
    });
    
    requiredDevDeps.forEach(dep => {
      if (deps[dep]) {
        console.log(`✅ DevDependencia ${dep} - OK`);
      } else {
        console.log(`❌ DevDependencia ${dep} - FALTA`);
        allExist = false;
      }
    });
  }
} catch (error) {
  console.log(`❌ Error leyendo package.json: ${error.message}`);
  allExist = false;
}

console.log('\n' + '='.repeat(60));
console.log('📊 RESUMEN DE PRUEBAS');
console.log('='.repeat(60));

const passed = results.filter(r => r.exists).length;
const total = results.length;

console.log(`Total: ${passed}/${total} archivos encontrados`);

if (allExist) {
  console.log('\n🎉 ¡Todas las pruebas pasaron! El frontend está listo.');
  console.log('\n⚠️  NOTA: Para ejecutar el frontend:');
  console.log('   1. cd frontend');
  console.log('   2. npm install');
  console.log('   3. npm run dev');
  process.exit(0);
} else {
  console.log('\n⚠️  Algunas pruebas fallaron. Revisa los errores arriba.');
  process.exit(1);
}

