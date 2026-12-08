import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { getOverwolfHost, readCpuInfo } from '../../utils/overwolf';
import classes from './HardwareInfo.module.css';

function HardwareInfo(): JSX.Element {
  const [cpu, setCPU] = useState<string>('Loading…');

  useEffect(() => {
    let active = true;
    readCpuInfo(getOverwolfHost()?.utils, (value) => {
      if (active) setCPU(value ?? 'Unavailable');
    });
    return () => {
      active = false;
    };
  }, []);

  return <p className={classes.message}>CPU: {cpu}</p>;
}

export default HardwareInfo;
