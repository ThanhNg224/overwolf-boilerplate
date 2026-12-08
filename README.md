# Overwolf Boilerplate

A starter for desktop Overwolf WebApps with React, TypeScript, Vite, and an
Express API. The development window is a component gallery, not Storybook.

## Development

Use Node.js 24 LTS and npm. This project uses the committed npm lockfile.

```sh
npm ci
npm run dev
```

The client uses `http://localhost:3000`, matching the Overwolf manifest. Set
`PORT` in the environment or a root `.env` file to change the API port
(default 3001). Vite proxies `/api` to that port, including `GET /api/hello`.
Run the servers separately with `npm run client:dev` and `npm run server:dev`.

## Build and verify

```sh
npm test
npm run build
npm run test:smoke
```

The build emits the API at `dist/server/server.js` and the three app pages in
`dist/overwolf/build/`. `npm start` starts only the built API. Smoke tests
verify all declared window files and make a real HTTP request to the built API.
To check the native integration, use the Windows Overwolf client with developer
access and load `dist/overwolf/` as an unpacked extension. CI does not run Overwolf.

MIT. See [LICENSE](LICENSE) for the original notice.
