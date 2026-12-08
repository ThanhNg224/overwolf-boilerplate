# Overwolf Boilerplate

A starter for a desktop Overwolf WebApp using React, TypeScript and Vite, with an Express API for local development and server-side features.

## Project layout

| Part                                             | What it does                                                                                                                                    |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [Overwolf manifest](dist/overwolf/manifest.json) | Declares the background, desktop and development windows and their local debug URLs.                                                            |
| [React client](src/app/App.tsx)                  | Renders the desktop UI. The [development window](src/app/Dev.tsx) is a component gallery, not Storybook.                                        |
| [Express API](src/server.ts)                     | Mounts the example [hello endpoint](src/lib/router.ts) under `/api`. [Vite](vite.config.js) proxies browser requests to the API in development. |

## Develop

Use Node.js 24 LTS and npm with the committed lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the client. The API defaults to port **3001**; set `PORT` in your environment or root `.env` to change it. The client port is fixed to match the manifest’s debug URLs. Try [the proxied hello endpoint](http://localhost:3000/api/hello), or run `npm run client:dev` and `npm run server:dev` separately.

## Build and verify

```sh
npm test
npm run build
npm run test:smoke
```

`npm test` checks types, formatting and lint, plus browser fallback and native API handling with mocked Overwolf APIs. The build writes the Express entry point to `dist/server/server.js` and the three app pages to `dist/overwolf/build/`. [The smoke tests](test/smoke.test.mjs) verify each manifest window has a built page and make an HTTP request to the built API. `npm start` starts the built API only.

For native testing, load `dist/overwolf/` as an unpacked extension in the Windows Overwolf client with developer access. [CI](.github/workflows/ci.yml) verifies the web build and HTTP smoke tests, not the native client.

MIT. See [LICENSE](LICENSE).
