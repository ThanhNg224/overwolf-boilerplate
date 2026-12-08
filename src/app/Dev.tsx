import type { JSX } from 'react';
import styles from './Dev.module.css';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import * as examples from './components/examples';

const examplesList = Object.entries(examples)
  .map(([key, value]) => ({
    title: key.replace(/([a-z])([A-Z])/g, '$1 $2'),
    component: value,
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

function App(): JSX.Element {
  return (
    <Router>
      <div className={styles.container}>
        <aside className={styles.aside}>
          <h2>Examples</h2>
          <nav>
            <ul>
              {examplesList.map((example) => (
                <li key={example.title}>
                  <Link to={`/${example.title}`}>{example.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<p>Please select an example</p>} />
            {examplesList.map((example) => (
              <Route
                key={example.title}
                path={`/${example.title}`}
                element={<example.component />}
              />
            ))}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
