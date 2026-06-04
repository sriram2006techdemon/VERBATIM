# VERBATIM

Turn a selfie into a **photorealistic 3D human avatar** you can view in the round, on your phone (iOS + Android).

Built with **Expo / React Native** + **three.js** (`@react-three/fiber`). The face/body reconstruction backend is pluggable, so you can run it offline today and swap in a real "digital twin" service when you're ready.

---

## How it works

```
 Selfie ──▶ AvatarProvider ──▶ .glb 3D model ──▶ react-three-fiber viewer
 (camera /   (mock | RPM |       (riggable        (orbit, zoom, auto-spin)
  gallery)    your ML)            human)
```

1. **Capture** — `CaptureScreen` lets the user take or pick a front-facing photo.
2. **Generate** — the selected `AvatarProvider` turns the photo into a 3D `.glb`.
3. **View** — `ViewerScreen` renders the model with lighting + orbit controls.

The app code only ever depends on the `AvatarProvider` interface
(`src/types/avatar.ts`), so the actual reconstruction engine is a drop-in.

---

## ⚠️ Important: about "exact facial features"

A model that truly resembles a **specific real person** requires **3D face
reconstruction** — a machine-learning model. That cannot be bundled into this
repo; it lives in a backend service. This project ships two providers:

| Provider          | Config value        | What it does                                              | Needs |
|-------------------|---------------------|-----------------------------------------------------------|-------|
| **Mock** (default)| `mock`              | Ignores the photo, returns a demo human `.glb`. Lets the whole app run with **no API keys**. | nothing |
| **Ready Player Me** | `ready-player-me` | Real selfie → avatar reconstruction via RPM's Avatar API. | RPM account + subdomain |

Other backends (Avaturn, in-house ML, etc.) are a single new class implementing
`AvatarProvider` plus one line in `src/services/avatarService.ts`.

> This app does **not** secretly access your device. It only uses the camera /
> photo library *after you tap a button and grant permission*, and only sends a
> photo to a provider you've configured.

---

## Run it

```bash
npm install
npm start        # then press i (iOS sim), a (Android), or scan the QR in Expo Go
```

Out of the box it uses the **mock** provider, so you'll see a real 3D human you
can rotate immediately — no accounts required.

### Switch to real face reconstruction (Ready Player Me)

In `app.json` set:

```jsonc
"extra": {
  "avatarProvider": "ready-player-me",
  "readyPlayerMeSubdomain": "your-subdomain"   // from your RPM dashboard
}
```

RPM's endpoints evolve; the only file you'd ever need to adjust is
`src/services/providers/readyPlayerMeProvider.ts` (two `fetch` calls).

---

## Project layout

```
App.tsx                          App entry + navigation
src/
  navigation.ts                  Route/param types
  types/avatar.ts                AvatarProvider contract + shared types
  services/
    avatarService.ts             Picks the provider from app.json
    providers/
      mockProvider.ts            Offline demo backend
      readyPlayerMeProvider.ts   Real selfie→avatar backend
  components/
    PhotoPicker.tsx              Camera / gallery capture + preview
    AvatarModel.tsx              Loads & spins the .glb (Suspense)
  screens/
    CaptureScreen.tsx            Photo + "Generate avatar"
    ViewerScreen.tsx             3D canvas, lighting, orbit controls
```

---

## Roadmap ideas

- Multi-angle capture (front + profile) for better reconstruction
- Body measurements / SMPL body model for full-body accuracy
- Facial animation & lip-sync (visemes) for a talking twin
- Save/load avatars locally and to a backend
- AR mode (place your twin in the room) via `expo-three` + ARKit/ARCore

---

## License

MIT — do what you like, just be respectful: only build avatars of people who've
consented.
