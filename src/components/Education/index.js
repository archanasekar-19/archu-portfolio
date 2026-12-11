import React from 'react';
import styled from 'styled-components';
import { education } from '../../data/constants';
import { FiAward, FiCalendar } from 'react-icons/fi';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 56px 28px;

  @media (max-width: 640px) {
    padding: 40px 18px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1220px;
  gap: 28px;
`;

const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Eyebrow = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
`;

const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.8px;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;

  @media (max-width: 640px) {
    font-size: 28px;
  }
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 640px;
  line-height: 1.6;
  margin: 0;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 20px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const EducationCard = styled.div`
  width: 100%;
  background-color: ${({ theme }) => theme.card};
  border-radius: 22px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

const CardTop = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const LogoBox = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const SchoolDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const SchoolName = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  line-height: 1.3;
`;

const Degree = styled.div`
  font-size: 13.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.4;
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const MetaFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const DateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};
`;

const GradeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.accentSoft};
  color: ${({ theme }) => theme.accent};
  padding: 5px 12px;
  border-radius: 999px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
`;

const Education = () => {
  return (
    <Container id="education">
      <Wrapper>
        <SectionHeader>
          <Eyebrow>04 / Academic Foundation</Eyebrow>
          <Title>Education</Title>
          <Subtitle>
            Strong computer science fundamentals in algorithms, OOP, distributed systems, and applied machine learning.
          </Subtitle>
        </SectionHeader>

        <CardGrid>
          {education.map((item) => (
            <EducationCard key={item.id}>
              <CardTop>
                <Header>
                  <LogoBox>
                    <Logo src={item.img} alt={item.school} loading="lazy" />
                  </LogoBox>
                  <SchoolDetails>
                    <SchoolName>{item.school}</SchoolName>
                    <Degree>{item.degree}</Degree>
                  </SchoolDetails>
                </Header>
                <Description>{item.desc}</Description>
              </CardTop>

              <MetaFooter>
                <DateBadge>
                  <FiCalendar size={12} /> {item.date}
                </DateBadge>
                {item.grade && (
                  <GradeBadge>
                    <FiAward size={12} /> {item.grade}
                  </GradeBadge>
                )}
              </MetaFooter>
            </EducationCard>
          ))}
        </CardGrid>
      </Wrapper>
    </Container>
  );
};

export default Education;
