import React from 'react';
import {
  Nav,
  NavLink,
  NavbarContainer,
  NavLogo,
  NavItems,
  ResumeButton,
  ButtonContainer,
  ThemeToggleBtn,
  MobileControls,
  MobileIcon,
  MobileMenu,
  MobileLink,
} from './NavbarStyledComponent';
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from 'react-icons/fi';
import { Bio } from '../../data/constants';

const Navbar = ({ darkMode, setDarkMode, onNavigateHub }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleHubNav = (e, tab) => {
    e.preventDefault();
    setIsOpen(false);
    if (onNavigateHub) {
      onNavigateHub(tab);
    }
  };

  return (
    <Nav>
      <NavbarContainer>
        <NavLogo to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span>
            Archana <span className="dot">Sekar</span>
          </span>
        </NavLogo>

        <NavItems aria-label="Primary navigation">
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#career-hub" onClick={(e) => handleHubNav(e, 'experience')}>
            Experience
          </NavLink>
          <NavLink href="#career-hub" onClick={(e) => handleHubNav(e, 'skills')}>
            Stack
          </NavLink>
          <NavLink href="#career-hub" onClick={(e) => handleHubNav(e, 'hobbies')}>
            Hobbies &amp; Academic
          </NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </NavItems>

        <ButtonContainer>
          <ThemeToggleBtn
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </ThemeToggleBtn>
          <ResumeButton href={Bio.resume} target="_blank" rel="noreferrer">
            Résumé <FiArrowUpRight size={15} />
          </ResumeButton>
        </ButtonContainer>

        <MobileControls>
          <ThemeToggleBtn
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </ThemeToggleBtn>
          <MobileIcon
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </MobileIcon>
        </MobileControls>

        {isOpen && (
          <MobileMenu>
            <MobileLink href="#projects" onClick={() => setIsOpen(false)}>
              Projects
            </MobileLink>
            <MobileLink href="#career-hub" onClick={(e) => handleHubNav(e, 'experience')}>
              Experience
            </MobileLink>
            <MobileLink href="#career-hub" onClick={(e) => handleHubNav(e, 'demos')}>
              Demos &amp; npm
            </MobileLink>
            <MobileLink href="#career-hub" onClick={(e) => handleHubNav(e, 'skills')}>
              Tech Stack
            </MobileLink>
            <MobileLink href="#career-hub" onClick={(e) => handleHubNav(e, 'hobbies')}>
              Hobbies &amp; Academic
            </MobileLink>
            <MobileLink href="#career-hub" onClick={(e) => handleHubNav(e, 'education')}>
              Education
            </MobileLink>
            <MobileLink href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </MobileLink>
            <ResumeButton
              href={Bio.resume}
              target="_blank"
              rel="noreferrer"
              style={{ marginTop: '8px', justifyContent: 'center' }}
              onClick={() => setIsOpen(false)}
            >
              View Résumé <FiArrowUpRight size={15} />
            </ResumeButton>
          </MobileMenu>
        )}
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
