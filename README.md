# NeonSport

## Дерево
    .github/workflows/build-apk.yml   сборка APK и публикация сайта
    app/
      index.html  package.json  vite.config.js  capacitor.config.json
      public/     splash.gif, icon.png
      src/        main.jsx, App.jsx, ExerciseList.jsx, data.js, styles.css
      scripts/    setup-android.mjs
      android-res/  иконки mipmap-*, adaptive icon, splash, стили
    website/      index.html, icon.png, NeonSport.apk (появится после сборки)

Картинки уже лежат на местах. Для замены: app/public/splash.gif, app/public/icon.png,
website/icon.png. Иконки Android лежат отдельно в app/android-res/mipmap-*.

## Сборка через GitHub Actions
1. Создайте репозиторий и отправьте проект в ветку main через git push
   (проверьте, что папка .github тоже загрузилась).
2. Settings → Pages → Source: GitHub Actions.
3. Actions → Build APK → Run workflow. APK появится в website/ и на сайте.

### Постоянный ключ подписи (сделайте до раздачи APK)
    keytool -genkeypair -v -keystore release.jks -alias neonsport -keyalg RSA -keysize 2048 -validity 10000
    base64 -w0 release.jks        (macOS: base64 -i release.jks)
Добавьте секреты KEYSTORE_BASE64 и KEYSTORE_PASSWORD (Settings → Secrets and variables → Actions).
Ключ и пароль сохраните, в репозиторий не коммитьте. Без них APK подписывается временным
debug-ключом, и для обновления старую версию придётся удалять.

## Сборка в Android Studio
Нужны Node 22, JDK 21, Android Studio с Android SDK 35.

    cd app
    npm install
    npm run android:setup
    npx cap open android

В Android Studio: Build → Build APK(s). После изменений кода: npm run android:sync.
Готовый APK переименуйте в NeonSport.apk и положите в website/.

## Упражнения
Добавляются в app/src/data.js, формат описан в начале файла.
