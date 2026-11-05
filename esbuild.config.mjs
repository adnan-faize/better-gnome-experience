import * as esbuild from 'esbuild';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// Clean and recreate dist directories
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/schemas', { recursive: true });

// Copy static assets
fs.copyFileSync('metadata.json', 'dist/metadata.json');
fs.copyFileSync('styles/stylesheet.css', 'dist/stylesheet.css');

// Copy all .gschema.xml files to dist/schemas/
const schemaFiles = fs
    .readdirSync('schemas')
    .filter((f) => f.endsWith('.gschema.xml'));
for (const file of schemaFiles) {
    fs.copyFileSync(
        path.join('schemas', file),
        path.join('dist/schemas', file)
    );
}

// Compile all schemas into dist/schemas/gschemas.compiled
try {
    execSync('glib-compile-schemas dist/schemas');
} catch (error) {
    console.error('Failed to compile GSettings schemas:', error);
    process.exit(1);
}

// Bundle TypeScript
await esbuild.build({
    entryPoints: ['src/extension.ts'],
    outfile: 'dist/extension.js',
    bundle: true,
    format: 'esm',
    target: 'esnext',
    external: ['gi://*', 'resource://*']
});
