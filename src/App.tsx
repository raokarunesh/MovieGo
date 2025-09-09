import { useEffect } from "react";
import { themeChange } from "theme-change";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Trending from "./pages/Trending.tsx";
import { Routes, Route } from "react-router-dom";
import Search from "./pages/Search.tsx";

const App = () => {
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </>
  );
};

export default App;
