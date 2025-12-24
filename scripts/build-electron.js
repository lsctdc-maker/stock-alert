const esbuild = require('esbuild');
const path = require('path');

const isDev = process.argv.includes('--dev');

async function build() {
  const commonOptions = {
    bundle: true,
    platform: 'node',
    target: 'node18',
    format: 'cjs',
    external: ['electron'],
    sourcemap: isDev ? 'inline' : false,
    minify: !isDev,
    // Electron built-in modules should not be bundled
    define: {
      'process.env.NODE_ENV': isDev ? '"development"' : '"production"',
    },
  };

  // Build main process
  await esbuild.build({
    ...commonOptions,
    entryPoints: [path.resolve(__dirname, '../electron/main.ts')],
    outfile: path.resolve(__dirname, '../dist-electron/main.js'),
  });

  // Build preload script
  await esbuild.build({
    ...commonOptions,
    entryPoints: [path.resolve(__dirname, '../electron/preload.ts')],
    outfile: path.resolve(__dirname, '../dist-electron/preload.js'),
  });

  console.log('Electron build complete!');
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
