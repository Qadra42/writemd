#!/usr/bin/env bun

/**
 * Quick test script to publish the example note
 * Run with: bun scripts/test-publish.ts
 */

import { readFileSync } from 'fs';

const API_URL = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';

async function testPublish() {
  console.log('📝 Reading test note...');

  const markdown = readFileSync('examples/test-note.md', 'utf-8');

  console.log(`📤 Publishing to ${API_URL}/api/publish...\n`);

  try {
    const response = await fetch(`${API_URL}/api/publish`, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/markdown',
      },
      body: markdown,
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Failed to publish:');
      console.error(error);
      process.exit(1);
    }

    const data = await response.json();

    console.log('✅ Published successfully!\n');
    console.log('📋 Response:');
    console.log(JSON.stringify(data, null, 2));
    console.log('\n🔗 View your note:');
    console.log(`   ${data.url}`);
    console.log('\n📄 Raw markdown:');
    console.log(`   ${data.raw_url}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    console.error('\n💡 Make sure the dev server is running: bun dev');
    process.exit(1);
  }
}

testPublish();
