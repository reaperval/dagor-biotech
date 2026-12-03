import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Catalog from './components/Catalog.jsx';
import Contacts from './components/Contacts.jsx';
import useTheme from './hooks/useTheme.js';
import Banner from './components/Banner.jsx';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Banner />
        <Hero />
        <Catalog />
      </main>
      <Contacts />
    </>
  );
}
