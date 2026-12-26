# Project guide

## Architecture

```mermaid
flowchart TD
  USER[User] --> EXPO[Expo app runtime]
  EXPO --> ROUTER[Expo Router entry]
  ROUTER --> LAYOUT[app/_layout.tsx]
  LAYOUT --> UI[React Native listing UI]
  LAYOUT --> DATA[Hard-coded sample listing array]
  INDEX[app/index.tsx placeholder] -. separate route file .-> ROUTER
  UI --> DEVICE[iOS / Android / web]
  CSS[global.css + NativeWind] --> UI
```

This diagram reflects the source currently checked in, not the larger backend architecture described in the repository's original summary. The visible listing data is a local array in `app/_layout.tsx`; `app/index.tsx` is a placeholder. There is no Supabase client, Zustand store, remote data flow, or authentication implementation in the current dependencies/source.

## Technology decisions

- Expo SDK 54 and Expo Router provide the cross-platform app runtime and file-based routing.
- React Native 0.81 and React 19 implement native UI; TypeScript is enabled through the Expo project configuration.
- NativeWind 4 and Tailwind CSS 3 are installed for utility styling, with `global.css` and Babel/Metro/Tailwind configuration.
- React Navigation dependencies support navigation integration. Supabase and Zustand are mentioned in the prior project description but are not installed or used in the current code.
- Web output is configured as static in `app.json`; there is no backend service configured.

## Setup

Requirements: Node.js compatible with Expo SDK 54, npm, and (for device builds) the relevant Android/iOS tooling or Expo Go.

```sh
git clone https://github.com/prachi8619/real-estate-app.git
cd real-estate-app
npm ci
npx expo start
```

Use the Expo CLI prompts to open Expo Go, an emulator/simulator, or a development build. Useful scripts:

```sh
npm run android
npm run ios
npm run web
npm run lint
```

## Automated test coverage

No test files or test script are currently present. `npm run lint` runs Expo's lint checks, but linting is not behavioral test coverage. There is no coverage report or threshold. Once screens and data access are separated into components/services, add Jest and React Native Testing Library tests for listing rendering, search/filter behavior, loading/error states, and data-service boundaries; mock backend calls rather than requiring a live Supabase project.

## Deployment

No deployment workflow or EAS configuration is checked in. For native builds, configure an Expo/EAS project and credentials, then use EAS Build (for example, `npx eas-cli build:configure` followed by `npx eas-cli build --platform all`). App Store/Google Play submission requires the corresponding developer accounts and signing configuration.

For the configured static web target, build with:

```sh
npx expo export --platform web
```

The output is static assets (normally `dist/`) and must be hosted by a static web host. These are deployment paths to configure; no build or publish is currently automated by this repository.

## Known limitations and future enhancements

- Listings are mock data; search only displays an alert and does not filter results.
- Supabase, Zustand, authentication, persistence, and real listing detail flows are not implemented despite the prior project summary.
- `app/index.tsx` remains a starter placeholder, and there is no automated behavioral test suite.
- Add a typed listing model and data-access layer, integrate/configure the chosen backend and state management, implement search and detail routes, and add component/service tests before production deployment.
- Add EAS project/build configuration and a repeatable release process when store distribution is required.
