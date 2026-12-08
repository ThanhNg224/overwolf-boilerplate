import { restoreDeclaredWindow, waitForOverwolf } from './utils/overwolf';

void waitForOverwolf().then((host) => {
  if (!host) return;

  restoreDeclaredWindow(host.windows, 'desktop');
  restoreDeclaredWindow(host.windows, 'development');
});
