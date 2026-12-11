import React, { useState } from 'react';
import styled from 'styled-components';
import { skills } from '../../data/constants';
import {
  FiLayout,
  FiServer,
  FiCpu,
  FiSmartphone,
  FiActivity,
  FiCloud,
  FiTool,
} from 'react-icons/fi';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 64px 28px;

  @media (max-width: 640px) {
    padding: 44px 18px;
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

const Desc = styled.p`
  font-size: 16px;
  max-width: 680px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const SkillsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 20px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: ${({ theme }) => theme.shadow};
  border-radius: 22px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const CategoryIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CategoryIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
`;

const SkillTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const CountBadge = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_muted};
  background: ${({ theme }) => theme.chipBg};
  padding: 4px 10px;
  border-radius: 999px;
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkillItem = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.chipText};
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  padding: 7px 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primarySoft};
  }
`;

const SkillImage = styled.img`
  width: 17px;
  height: 17px;
  object-fit: contain;
  border-radius: 3px;
`;

const FallbackDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
`;

const getCategoryIcon = (title) => {
  const lower = title.toLowerCase();
  if (lower.includes('front')) return <FiLayout />;
  if (lower.includes('back')) return <FiServer />;
  if (lower.includes('ai')) return <FiCpu />;
  if (lower.includes('mobile')) return <FiSmartphone />;
  if (lower.includes('machine')) return <FiActivity />;
  if (lower.includes('devops') || lower.includes('cloud')) return <FiCloud />;
  return <FiTool />;
};

const SkillBadge = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <SkillItem>
      {!imgFailed && item.image ? (
        <SkillImage
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <FallbackDot />
      )}
      <span>{item.name}</span>
    </SkillItem>
  );
};

const Skills = () => {
  return (
    <Container id="skills">
      <Wrapper>
        <SectionHeader>
          <Eyebrow>03 / Technical Stack</Eyebrow>
          <Title>Skills &amp; Engineering Arsenal</Title>
          <Desc>
            Production-tested frameworks, libraries, AI orchestration tools, and cloud infrastructure powering my web and mobile builds.
          </Desc>
        </SectionHeader>

        <SkillsGrid>
          {skills.map((skill, idx) => (
            <SkillCard key={skill.title ?? idx}>
              <CardHeader>
                <CategoryIdentity>
                  <CategoryIcon>{getCategoryIcon(skill.title)}</CategoryIcon>
                  <SkillTitle>{skill.title}</SkillTitle>
                </CategoryIdentity>
                <CountBadge>{skill.skills.length}</CountBadge>
              </CardHeader>

              <SkillList>
                {skill.skills.map((item, i) => (
                  <SkillBadge key={item.name ?? i} item={item} />
                ))}
              </SkillList>
            </SkillCard>
          ))}
        </SkillsGrid>
      </Wrapper>
    </Container>
  );
};

export default Skills;
