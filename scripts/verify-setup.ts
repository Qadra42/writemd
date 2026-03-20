#!/usr/bin/env bun

/**
 * Setup verification script for NotePub
 * Run with: bun scripts/verify-setup.ts
 */

import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

const checks = {
  passed: 0,
  failed: 0,
  warnings: 0
};

function pass(message: string) {
  console.log(`✅ ${message}`);
  checks.passed++;
}

function fail(message: string) {
  console.log(`❌ ${message}`);
  checks.failed++;
}

function warn(message: string) {
  console.log(`warn️  ${message}`);
  checks.warnings++;
}

console.log('\n🔍 Verifying NotePub setup...\n');

// Check 1: Dependencies
console.log('📦 Checking dependencies...');
if (existsSync('node_modules')) {
  pass('node_modules exists');
} else {
  fail('node_modules not found - run: bun install');
}

if (existsSync('bun.lock')) {
  pass('bun.lock exists');
} else {
  warn('bun.lock not found - consider running: bun install');
}

// Check 2: Environment variables
console.log('\n🔐 Checking environment...');
if (existsSync('.env')) {
  pass('.env file exists');

  const envContent = readFileSync('.env', 'utf-8');

  if (envContent.includes('PUBLIC_SUPABASE_URL=')) {
    if (envContent.includes('your-project.supabase.co')) {
      fail('PUBLIC_SUPABASE_URL still has placeholder value');
    } else if (envContent.match(/PUBLIC_SUPABASE_URL=https:\/\/.+\.supabase\.co/)) {
      pass('PUBLIC_SUPABASE_URL looks valid');
    } else {
      warn('PUBLIC_SUPABASE_URL might be invalid');
    }
  } else {
    fail('PUBLIC_SUPABASE_URL not found in .env');
  }

  if (envContent.includes('PUBLIC_SUPABASE_ANON_KEY=')) {
    if (envContent.includes('your-anon-key')) {
      fail('PUBLIC_SUPABASE_ANON_KEY still has placeholder value');
    } else if (envContent.match(/PUBLIC_SUPABASE_ANON_KEY=eyJ[A-Za-z0-9-_]+/)) {
      pass('PUBLIC_SUPABASE_ANON_KEY looks valid');
    } else {
      warn('PUBLIC_SUPABASE_ANON_KEY might be invalid');
    }
  } else {
    fail('PUBLIC_SUPABASE_ANON_KEY not found in .env');
  }

} else {
  fail('.env file not found - copy from .env.example');
}

// Check 3: Required files
console.log('\n📁 Checking project structure...');
const requiredFiles = [
  'src/lib/supabase.ts',
  'src/lib/store.ts',
  'src/lib/markdown.ts',
  'src/pages/api/publish.ts',
  'src/pages/s/[id].astro',
  'src/components/Editor.tsx',
  'supabase/migrations/20260319_create_notes.sql'
];

for (const file of requiredFiles) {
  if (existsSync(file)) {
    pass(`${file} exists`);
  } else {
    fail(`${file} missing`);
  }
}

// Check 4: Try to load env vars
console.log('\n🌐 Testing environment variable loading...');
try {
  const url = process.env.PUBLIC_SUPABASE_URL;
  const key = process.env.PUBLIC_SUPABASE_ANON_KEY;

  if (url && url !== 'https://your-project.supabase.co') {
    pass('Environment variables can be loaded');
  } else {
    warn('Environment variables loaded but have placeholder values');
  }
} catch (error) {
  fail('Failed to load environment variables');
}

// Summary
console.log('\n' + '='.repeat(50));
console.log('📊 Summary:');
console.log(`   ✅ Passed: ${checks.passed}`);
console.log(`   ❌ Failed: ${checks.failed}`);
console.log(`   warn️  Warnings: ${checks.warnings}`);
console.log('='.repeat(50));

if (checks.failed === 0 && checks.warnings === 0) {
  console.log('\n🎉 All checks passed! You\'re ready to run: bun dev\n');
  process.exit(0);
} else if (checks.failed === 0) {
  console.log('\n✅ No critical issues, but there are warnings.\n');
  console.log('You can still try running: bun dev\n');
  process.exit(0);
} else {
  console.log('\n❌ There are issues that need to be fixed.\n');
  console.log('See SETUP.md for detailed instructions.\n');
  process.exit(1);
}
