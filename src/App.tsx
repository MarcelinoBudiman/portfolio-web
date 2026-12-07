import { PROFILE } from './data/portfolio';

export function App() {
  return (
    <div className="app-shell">
      <main className="chapter-main">
        <h1>{PROFILE.name}</h1>
        <p>{PROFILE.headline}</p>
      </main>
    </div>
  );
}
