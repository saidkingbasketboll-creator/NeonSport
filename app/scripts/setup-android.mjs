// Запускается один раз после "cap add android": иконки, splash, portrait, версия, подпись
import { cpSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
const main = 'android/app/src/main';
for (const d of readdirSync(`${main}/res`)) {
  if (d.startsWith('drawable')) rmSync(`${main}/res/${d}/splash.png`, { force: true });
}
cpSync('android-res', `${main}/res`, { recursive: true });

const edit = (file, fn) => writeFileSync(file, fn(readFileSync(file, 'utf8')));
edit(`${main}/AndroidManifest.xml`, (s) => s.includes('screenOrientation') ? s :
  s.replace('android:name=".MainActivity"', 'android:name=".MainActivity"\n            android:screenOrientation="portrait"'));
edit('android/app/build.gradle', (s) => s.includes('NEONSPORT') ? s : s
  .replace(/versionCode \d+/, 'versionCode((System.getenv("VERSION_CODE") ?: "1").toInteger())')
  .replace(/versionName "[^"]*"/, 'versionName "1.0.0"') + `
// NEONSPORT: подпись release (без своего ключа используется debug-ключ)
android {
    signingConfigs {
        neon {
            def path = System.getenv("KEYSTORE_FILE")
            if (path) {
                storeFile file(path)
                storePassword System.getenv("KEYSTORE_PASSWORD")
                keyAlias "neonsport"
                keyPassword System.getenv("KEYSTORE_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            signingConfig System.getenv("KEYSTORE_FILE") ? signingConfigs.neon : signingConfigs.debug
        }
    }
}
`);
console.log('Android настроен');
