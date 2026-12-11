import { Link as LinkR } from 'react-router-dom';
import styled from 'styled-components';

export const Nav = styled.header`
  background-color: ${({ theme }) => theme.navBg};
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background-color 0.25s ease, border-color 0.25s ease;
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  width: 100%;
  padding: 0 28px;
  max-width: 1220px;
  position: relative;

  @media screen and (max-width: 640px) {
    padding: 0 18px;
  }
`;

export const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 21px;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  flex-shrink: 0;

  span.dot {
    color: ${({ theme }) => theme.primary};
  }
`;

export const NavItems = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 5px;
  border-radius: 999px;

  @media screen and (max-width: 860px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 500;
  font-size: 14px;
  padding: 7px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    background: ${({ theme }) => theme.card};
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media screen and (max-width: 860px) {
    display: none;
  }
`;

export const ThemeToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
`;

export const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.primary};
  color: #FFFFFF;
  border-radius: 999px;
  padding: 9px 18px;
  font-weight: 600;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s ease;
  cursor: pointer;
  box-shadow: 0 4px 14px ${({ theme }) => theme.primarySoft};

  &:hover {
    background: ${({ theme }) => theme.primaryHover};
    transform: translateY(-1px);
  }
`;

export const MobileControls = styled.div`
  display: none;
  align-items: center;
  gap: 10px;

  @media screen and (max-width: 860px) {
    display: flex;
  }
`;

export const MobileIcon = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  font-size: 18px;
  cursor: pointer;
  color: ${({ theme }) => theme.text_primary};
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: absolute;
  top: 72px;
  left: 0;
  right: 0;
  width: 100%;
  padding: 18px 24px 24px;
  background: ${({ theme }) => theme.card};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  box-shadow: ${({ theme }) => theme.shadowHover};
  z-index: 99;
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 600;
  font-size: 15px;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => theme.primarySoft};
    color: ${({ theme }) => theme.primary};
  }
`;
