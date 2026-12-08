import type { JSX } from 'react';
import logo from './logo.svg';
import styles from './App.module.css';
import Welcome from './components/Welcome/Welcome';
import { closeCurrentWindow, getOverwolfHost } from './utils/overwolf';

function App(): JSX.Element {
  const windows = getOverwolfHost()?.windows;
  return (
    <div className={styles.container}>
      <img src={logo} className={styles.logo} alt="logo" />
      <Welcome />
      <p>Something great will happen here!</p>
      <button onClick={() => closeCurrentWindow(windows)} disabled={!windows}>
        Close
      </button>
    </div>
  );
}

export default App;
