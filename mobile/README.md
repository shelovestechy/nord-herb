# NordHerb mobile beta

This is the React Native, Expo and TypeScript version of NordHerb. The existing website stays online while I build the phone app beside it.

## What works

- all 140 Finnish and English plant entries
- Finnish and English language switch
- search by name, scientific name, habitat or use
- paper-style plant cards and full detail pages
- safety traffic lights
- a proper placeholder when a photo is still missing
- camera and photo-library flow for plant identification
- three possible matches from the NordHerb beta API
- automatic link from a scientific name back to a NordHerb plant page

The identification result is a suggestion. It isn't proof that the plant is safe to collect or use. Plants have no interest in our release schedule or legal disclaimers.

## One data source

The website file `../data/herbs.json` is the original plant data. Run this after changing it:

```powershell
pnpm sync:data
```

Starting or exporting the app runs the same sync automatically. Existing plant images are copied too. At the moment the repository doesn't contain the image files referenced by four entries so the app shows `IMAGE COMING SOON`.

## Run with Expo Go

The private beta currently uses Expo SDK 54 so it can run in the App Store and Google Play versions of Expo Go. A later installable build can move back to the latest Expo SDK.

Install the dependencies and start Expo:

```powershell
pnpm install
pnpm start
```

Scan the QR code with Expo Go on Android. On iPhone scan it with the Camera app and open the Expo Go link.

## Identification API

The beta uses `https://nordherb-api.onrender.com` by default. A different backend can still be used while developing:

```powershell
$env:EXPO_PUBLIC_API_URL="https://your-api.example.com"
pnpm start
```

The public API address is safe to include in the app. The Pl@ntNet API key belongs only in the backend. It must never be added here.

## Installable beta build

`eas.json` has an internal preview profile. Android produces an APK that can be shared with testers:

```powershell
eas build --profile preview --platform android
```

EAS asks for an Expo account when the first real build is created. iPhone distribution also needs the Apple signing flow.

## Checks

```powershell
pnpm typecheck
pnpm sync:data
```

## Sources

- [Expo: Create a project](https://docs.expo.dev/get-started/create-a-project/)
- [Expo: ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Expo: Internal distribution](https://docs.expo.dev/build/internal-distribution/)
- [React Native](https://reactnative.dev/)
