import React from 'react';
import styled from 'styled-components';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';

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

const TimelineList = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-left: 28px;

  &::before {
    content: '';
    position: absolute;
    left: 7px;
    top: 12px;
    bottom: 12px;
    width: 2px;
    background: linear-gradient(
      to bottom,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.border}
    );
    border-radius: 999px;
  }

  @media (max-width: 640px) {
    padding-left: 0;

    &::before {
      display: none;
    }
  }
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <SectionHeader>
          <Eyebrow>01 / Career Track</Eyebrow>
          <Title>Work Experience</Title>
          <Subtitle>
            Delivering production fintech SaaS, full-stack web architectures, and native mobile security across agile engineering teams.
          </Subtitle>
        </SectionHeader>

        <TimelineList>
          {experiences.map((experience, idx) => (
            <ExperienceCard key={experience.id ?? idx} experience={experience} isCurrent={idx === 0} />
          ))}
        </TimelineList>
      </Wrapper>
    </Container>
  );
};

export default Experience;
