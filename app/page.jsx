import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Cascade Index</strong><span>CSS browser compatibility</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>CSS browser support</h1><p>Compare browser versions and try CSS syntax in your current browser.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Cascade Index</span><a href="https://github.com/mdn/browser-compat-data">MDN Browser Compatibility Data 8.1.14</a></footer>
 </>;
}
