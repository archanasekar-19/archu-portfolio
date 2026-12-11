import React from 'react';
import styled from 'styled-components';
import { FiGithub, FiLinkedin, FiMail, FiFileText, FiArrowUp } from 'react-icons/fi';
import { Bio } from '../../data/constants';

const FooterContainer = styled.footer`
  width: 100%;
  padding: 32px 28px;
  display: flex;
  justify-content: center;
  border-top: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  margin-top: 28px;

  @media (max-width: 640px) {
    padding: 26px 18px;
  }
`;

const FooterWrapper = styled.div`
  width: 100%;
  max-width: 1240px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Logo = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 20px;
  color: ${({ theme }) => theme.text_primary};

  span {
    color: ${({ theme }) => theme.primary};
  }
`;

const Copyright = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.text_muted};
  margin: 0;
`;

const FooterNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 18px;
`;

const FooterLink = styled.a`
  font-size: 13.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SocialMediaIcons = styled.div`
  display: flex;
  gap: 10px;
`;

const SocialMediaIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text_secondary};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    color: #FFFFFF;
    transform: translateY(-2px);
  }
`;

function Footer({ onNavigateHub }) {
  const goHub = (e, tab) => {
    e.preventDefault();
    if (onNavigateHub) onNavigateHub(tab);
  };

  return (
    <FooterContainer>
      <FooterWrapper>
        <BrandColumn>
          <Logo>
            Archana <span>Sekar</span>
          </Logo>
          <Copyright>
            &copy; {new Date().getFullYear()} {Bio.name}. Full Stack Software Engineer.
          </Copyright>
        </BrandColumn>

        <FooterNav aria-label="Footer navigation">
          <FooterLink href="#projects">Projects</FooterLink>
          <FooterLink href="#career-hub" onClick={(e) => goHub(e, 'experience')}>Experience</FooterLink>
          <FooterLink href="#career-hub" onClick={(e) => goHub(e, 'demos')}>Demos &amp; npm</FooterLink>
          <FooterLink href="#career-hub" onClick={(e) => goHub(e, 'skills')}>Stack</FooterLink>
          <FooterLink href="#career-hub" onClick={(e) => goHub(e, 'hobbies')}>Hobbies &amp; Academic</FooterLink>
          <FooterLink href="#career-hub" onClick={(e) => goHub(e, 'education')}>Education</FooterLink>
          <FooterLink href="#contact">Contact</FooterLink>
        </FooterNav>

        <SocialMediaIcons>
          <SocialMediaIcon
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FiGithub size={16} />
          </SocialMediaIcon>
          <SocialMediaIcon
            href={Bio.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FiLinkedin size={16} />
          </SocialMediaIcon>
          <SocialMediaIcon
            href={`mailto:${Bio.email}`}
            aria-label="Email"
            title={Bio.email}
          >
            <FiMail size={16} />
          </SocialMediaIcon>
          <SocialMediaIcon
            href={Bio.resume}
            target="_blank"
            rel="noreferrer"
            aria-label="Resume"
            title="View Résumé"
          >
            <FiFileText size={16} />
          </SocialMediaIcon>
          <SocialMediaIcon
            as="button"
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            style={{ cursor: 'pointer' }}
          >
            <FiArrowUp size={16} />
          </SocialMediaIcon>
        </SocialMediaIcons>
      </FooterWrapper>
    </FooterContainer>
  );
}

export default Footer;
