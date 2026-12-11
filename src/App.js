import { ThemeProvider } from "styled-components";
import { useState, useEffect } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js';
import Navbar from "./components/Navbar";
import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import HeroSection from "./components/HeroSection";
import Projects from "./components/Projects";
import CareerHub from "./components/CareerHub";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";
import styled from "styled-components";

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  background-image:
    ${({ theme }) => theme.heroGlow},
    linear-gradient(to right, ${({ theme }) => theme.gridLine} 1px, transparent 1px),
    linear-gradient(to bottom, ${({ theme }) => theme.gridLine} 1px, transparent 1px);
  background-size: 100% 900px, 48px 48px, 48px 48px;
  background-repeat: no-repeat, repeat, repeat;
  color: ${({ theme }) => theme.text_primary};
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  transition: background-color 0.25s ease, color 0.25s ease;
`;

const MainContent = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved ? saved === "dark" : false;
    } catch {
      return false;
    }
  });
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const [hubTab, setHubTab] = useState('experience');

  useEffect(() => {
    try {
      localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const navigateToHub = (tab) => {
    setHubTab(tab);
    const el = document.getElementById('career-hub');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <Router basename={process.env.PUBLIC_URL}>
        <Body>
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onNavigateHub={navigateToHub}
          />
          <MainContent>
            <HeroSection />
            <Projects openModal={openModal} setOpenModal={setOpenModal} />
            <CareerHub
              activeTab={hubTab}
              setActiveTab={setHubTab}
              setOpenModal={setOpenModal}
            />
            <Contact />
          </MainContent>
          <Footer onNavigateHub={navigateToHub} />
          {openModal.state && (
            <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
          )}
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
