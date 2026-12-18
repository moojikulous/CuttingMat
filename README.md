# Cutting Mat

A mood board and scrapbook app that runs on its own. It needs no account and sends nothing anywhere. Once installed, it works offline. Your boards and photos are saved on the device you use it on.

## What's in this folder

- `index.html`: the whole app
- `manifest.webmanifest`: the app's name, colors and icons, so the phone can install it
- `sw.js`: lets the app open and work with no internet connection
- `icons/`: home screen icons
- `fonts/`: every font the app uses, so nothing loads from the internet

## 1. Put it online (one time, free)

Android installs apps like this only from a secure (https) web address. The easiest free host is GitHub Pages:

1. Make a free account at github.com.
2. Create a new repository, for example `cutting-mat`, and make it **Public**.
3. Click **Add file → Upload files**. Drag in everything **inside** this folder (index.html, sw.js, manifest.webmanifest, and the `icons` and `fonts` folders). Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch," choose `main` and `/ (root)`, then click **Save**.
5. After a minute or two, the app is live at `https://YOUR-USERNAME.github.io/cutting-mat/`

Any static host works the same way, for example Netlify or Cloudflare Pages: upload this folder as it is.

Anyone who has the address can open the app, but each person's boards stay on their own device. Nobody can see yours.

## 2. Install it on your Android phone

1. Open the address in **Chrome** on your phone.
2. Tap **Install** in the app's top bar. If you don't see it, open Chrome's **⋮** menu and tap **Install app** (or **Add to home screen → Install**).
3. Open Cutting Mat from your home screen. It opens full screen, like any other app, and works without internet.

## Keep your boards safe

Boards live only on the phone. Uninstalling the app or clearing Chrome's data for the site deletes them.

- **Boards → Back up all boards** saves one file with every board and photo.
- **Boards → Restore from a backup…** loads it back, on this phone or a new one.

## Updating the app

If you change any file, also change `VERSION` in `sw.js` (for example to `cutting-mat-v2`) and upload again. Phones pick up the new version the next time the app is opened with internet, and it shows from the launch after that.

## Optional: an APK for the Play Store or sideloading

Once the app is online (step 1), you can turn it into an Android package at pwabuilder.com: enter your address, choose **Android**, and download the package.
