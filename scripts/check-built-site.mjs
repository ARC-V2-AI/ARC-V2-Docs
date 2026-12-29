import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

const requiredPages = [
  'index.html',
  'getting-started/index.html',
  'architecture/index.html',
  'configuration/environment-variables/index.html',
  'reference/inference-runtime/index.html',
  'reference/installer/index.html',
  'reference/inference-client/index.html',
  'reference/memory-service/index.html',
];

for (const page of requiredPages) {
  const path = join(dist, page);
  assert.ok(existsSync(path), 'Missing built documentation page: ' + page);
}

const home = readFileSync(join(dist, 'index.html'), 'utf8');

// Public assets are copied to the build root. Starlight/Astro must add the
// configured GitHub Pages base exactly once when rendering the favicon URL.
assert.ok(existsSync(join(dist, 'favicon.svg')), 'Missing public favicon in the build output.');
assert.ok(
  home.includes('href="/ARC-V2-Docs/favicon.svg"'),
  'Homepage favicon link is missing the GitHub Pages base path.',
);
assert.ok(
  !home.includes('href="/ARC-V2-Docs/ARC-V2-Docs/favicon.svg"'),
  'Homepage favicon link contains the base path twice.',
);
assert.ok(
  !home.includes('href="/favicon.svg"'),
  'Homepage favicon link bypasses the GitHub Pages base path.',
);
for (const route of [
  'getting-started/',
  'architecture/',
  'configuration/environment-variables/',
  'reference/inference-runtime/',
  'operation/',
]) {
  assert.ok(
    home.includes('href="/ARC-V2-Docs/' + route),
    'Landing page link is missing the GitHub Pages base path: ' + route,
  );
}

assert.ok(
  !/href="\/(getting-started|architecture|configuration|reference|operation)\//.test(home),
  'Landing page contains a root-relative link that bypasses /ARC-V2-Docs/.',
);

const architecture = readFileSync(join(dist, 'architecture/index.html'), 'utf8');
assert.ok(architecture.includes('data-arc-mermaid'), 'Architecture page has no Mermaid component.');
assert.ok(architecture.includes('flowchart TD'), 'Architecture Mermaid source is missing.');
assert.ok(architecture.includes('On this page'), 'Architecture page is missing its table of contents.');

const environment = readFileSync(
  join(dist, 'configuration/environment-variables/index.html'),
  'utf8',
);
for (const variable of [
  'ENV_PATH',
  'ARC_RUNTIME_EMBEDDING_MODEL_PATH',
  'ARC_RUNTIME_CONTEXT_SNAPSHOT_MAX_BYTES',
  'ARC_RUNTIME_AUDIO_LANGUAGE',
  'ARC_RUNTIME_VIDEO_MAX_FRAMES',
  'ARC_MEMORY_PORT',
]) {
  assert.ok(environment.includes(variable), 'Environment reference is missing ' + variable);
}

console.log('Documentation build smoke checks passed.');
