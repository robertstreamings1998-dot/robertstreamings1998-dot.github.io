// Gera o projeto Android (Trusted Web Activity) para Meta Quest sem perguntas interativas.
// Uso: node gen-twa.mjs <url-do-manifest> <pasta-de-saida> <package-id> <version-code>
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@meta-quest/bubblewrap-core');
const { generateManifestChecksumFile } = require('@meta-quest/bubblewrap-cli/dist/lib/cmds/shared.js');

const [manifestUrl, outDirArg, packageId, versionCode = '1', keystore] = process.argv.slice(2);
const outDir = resolve(outDirArg);
mkdirSync(outDir, { recursive: true });

const m = await TwaManifest.fromWebManifest(manifestUrl);
m.isMetaQuest = true;
m.minSdkVersion = 23;
m.horizonOSAppMode = '2D';            // abre como janela; o botão "Entrar em VR" inicia o modo imersivo
m.display = 'standalone';
m.features = { ...m.features, horizonPlatformSDK: { enabled: true } };
m.packageId = packageId;
m.name = 'Visualizador STL para Quest';
m.launcherName = 'STL Quest';
m.appVersionCode = Number(versionCode);
m.appVersionName = `1.0.${versionCode}`;
m.signingKey = { path: resolve(keystore), alias: 'android' };
m.generatorApp = 'bubblewrap-cli';

const twaFile = join(outDir, 'twa-manifest.json');
await m.saveToFile(twaFile);
await new TwaGenerator().createTwaProject(outDir, m, new ConsoleLog('gen'));
await generateManifestChecksumFile(twaFile, outDir);
console.log('Projeto gerado em', outDir, 'pacote', packageId);
