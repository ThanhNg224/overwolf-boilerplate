type OverwolfHost = typeof overwolf;
type WindowApi = Pick<
  OverwolfHost['windows'],
  'obtainDeclaredWindow' | 'restore'
>;
type CloseApi = Pick<OverwolfHost['windows'], 'close' | 'getCurrentWindow'>;
type SystemApi = Pick<OverwolfHost['utils'], 'getSystemInformation'>;

export function getOverwolfHost(): OverwolfHost | undefined {
  return typeof overwolf === 'undefined' ? undefined : overwolf;
}

interface ReadinessOptions {
  userAgent?: string;
  readHost?: () => OverwolfHost | undefined;
  sleep?: (milliseconds: number) => Promise<void>;
}

/** Allow delayed native API injection, but never reload or block browser preview. */
export async function waitForOverwolf({
  userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent,
  readHost = getOverwolfHost,
  sleep = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: ReadinessOptions = {}): Promise<OverwolfHost | undefined> {
  let host = readHost();
  if (!userAgent.includes('OverwolfClient')) return host;

  for (let attempt = 0; !host && attempt < 20; attempt += 1) {
    await sleep(100);
    host = readHost();
  }
  return host;
}

export function readCpuInfo(
  api: SystemApi | undefined,
  onResult: (value: string | null) => void,
) {
  if (!api) {
    onResult(null);
    return;
  }
  api.getSystemInformation((result) => {
    onResult(result.success ? result.systemInfo?.CPU?.trim() || null : null);
  });
}

export function restoreDeclaredWindow(
  api: WindowApi | undefined,
  name: string,
  report: (message: string) => void = console.warn,
): void {
  if (!api) return;
  api.obtainDeclaredWindow(name, (result) => {
    if (!result.success || !result.window?.id) {
      report(`Could not obtain the ${name} window.`);
      return;
    }
    api.restore(result.window.id, (opened) => {
      if (!opened.success) report(`Could not restore the ${name} window.`);
    });
  });
}

export function closeCurrentWindow(api: CloseApi | undefined): void {
  if (!api) return;
  api.getCurrentWindow((result) => {
    if (result.success && result.window?.id) api.close(result.window.id);
  });
}
