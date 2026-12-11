import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { FiArrowUpRight, FiCalendar, FiBriefcase } from 'react-icons/fi';

const CardWrapper = styled.div`
  position: relative;
`;

const TimelineDot = styled.span`
  position: absolute;
  left: -28px;
  top: 30px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({ $isCurrent, theme }) => ($isCurrent ? theme.primary : theme.card)};
  border: 3px solid ${({ $isCurrent, theme }) => ($isCurrent ? theme.primarySoft : theme.primary)};
  box-shadow: 0 0 0 4px ${({ theme }) => theme.bg};
  z-index: 2;

  @media (max-width: 640px) {
    display: none;
  }
`;

const Card = styled.div`
  width: 100%;
  background-color: ${({ theme }) => theme.card};
  border-radius: 22px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 26px 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.borderHover};
  }

  @media (max-width: 640px) {
    padding: 20px;
    border-radius: 18px;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const CompanyInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const LogoBox = styled.a`
  height: 48px;
  min-width: 118px;
  max-width: 144px;
  padding: 6px 12px;
  border-radius: 12px;
  background: ${({ theme }) => (theme.mode === 'dark' ? '#231F1C' : '#FAF7F2')};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: ${({ theme }) => theme.primary};
  text-decoration: none;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const LogoImg = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const JobDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Role = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const CompanyLink = styled.a`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: fit-content;

  &:hover {
    text-decoration: underline;
  }

  span.loc {
    color: ${({ theme }) => theme.text_muted};
    font-weight: 500;
  }
`;

const DateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  padding: 6px 14px;
  border-radius: 999px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
`;

const Description = styled.p`
  font-size: 14.8px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const BottomRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
`;

const SkillTag = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.chipText};
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 5px 11px;
  border-radius: 8px;
`;

const DocButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 10px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
  }
`;

const ExperienceCard = ({ experience, isCurrent }) => {
  const [imgError, setImgError] = useState(false);
  const theme = useTheme();

  const logoSrc =
    theme.mode === 'dark' && experience.imgDark ? experience.imgDark : experience.img;

  return (
    <CardWrapper>
      <TimelineDot $isCurrent={isCurrent} />
      <Card>
        <Header>
          <CompanyInfo>
            <LogoBox
              href={experience.companyUrl || '#experience'}
              target={experience.companyUrl ? '_blank' : undefined}
              rel="noreferrer"
              title={`Visit ${experience.company}`}
            >
              {!imgError && logoSrc ? (
                <LogoImg
                  src={logoSrc}
                  alt={experience.company}
                  onError={() => setImgError(true)}
                />
              ) : (
                experience.company?.charAt(0) || <FiBriefcase />
              )}
            </LogoBox>
            <JobDetails>
              <Role>{experience.role}</Role>
              <CompanyLink
                href={experience.companyUrl || '#experience'}
                target={experience.companyUrl ? '_blank' : undefined}
                rel="noreferrer"
              >
                {experience.company}
                {experience.companyUrl && <FiArrowUpRight size={14} />}
                {experience.location && <span className="loc">· {experience.location}</span>}
              </CompanyLink>
            </JobDetails>
          </CompanyInfo>

          <DateBadge>
            <FiCalendar size={12} />
            {experience.date}
          </DateBadge>
        </Header>

        {experience?.desc && <Description>{experience.desc}</Description>}

        <BottomRow>
          {experience?.skills && (
            <SkillsList>
              {experience.skills.map((skill, index) => (
                <SkillTag key={index}>{skill}</SkillTag>
              ))}
            </SkillsList>
          )}
          {experience?.doc && (
            <DocButton href={experience.doc} target="_blank" rel="noreferrer">
              Internship Credential <FiArrowUpRight size={14} />
            </DocButton>
          )}
        </BottomRow>
      </Card>
    </CardWrapper>
  );
};

export default ExperienceCard;
