import React from 'react';
import styled from 'styled-components';
import { MdCheckCircle } from 'react-icons/md';
import { FiArrowUpRight, FiLock, FiAward, FiCode } from 'react-icons/fi';

const ViewMoreHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  transition: transform 0.2s ease;
`;

const Card = styled.article`
  width: 100%;
  background-color: ${({ theme }) => theme.card};
  cursor: pointer;
  border-radius: 24px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: row;
  overflow: hidden;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.borderHover};

    ${ViewMoreHint} {
      transform: translateX(4px);
    }
  }

  @media (max-width: 860px) {
    flex-direction: column;
  }
`;

const LeftSection = styled.div`
  flex: 0 0 36%;
  background-color: ${({ theme }) => theme.card_light};
  padding: 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  border-right: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 860px) {
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    padding: 24px;
  }
`;

const LeftTop = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const TopBadges = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
`;

const CategoryTag = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.primarySoft};
  padding: 5px 11px;
  border-radius: 999px;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.primary};
  }
`;

const DateText = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};
`;

const LeftTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 23px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  line-height: 1.25;
  letter-spacing: -0.3px;
`;

const LeftDescription = styled.p`
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
  margin: 0;
`;

const PreviewThumb = styled.div`
  width: 100%;
  height: 132px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bgLight};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const LeftFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_muted};
`;

const RightSection = styled.div`
  flex: 1;
  padding: 34px;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  gap: 14px;

  @media (max-width: 860px) {
    padding: 24px;
  }
`;

const RightTag = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent};
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.accent};
  }
`;

const RightTitle = styled.h4`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  line-height: 1.35;
`;

const FeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-top: 4px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.55;
`;

const IconWrapper = styled.div`
  color: ${({ theme }) => theme.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
  margin-top: 2px;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const Tag = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.primarySoft};
  padding: 5px 11px;
  border-radius: 8px;
`;

const ProjectCards = ({ project, setOpenModal }) => {
  return (
    <Card onClick={() => setOpenModal({ state: true, project })}>
      <LeftSection>
        <LeftTop>
          <TopBadges>
            <CategoryTag>
              {project.category === 'professional' ? 'Enterprise SaaS' : 'Research & Build'}
            </CategoryTag>
            <DateText>{project.date}</DateText>
          </TopBadges>
          <LeftTitle>{project.title}</LeftTitle>
          <LeftDescription>{project.description}</LeftDescription>
          {project.image && (
            <PreviewThumb>
              <img src={project.image} alt={project.title} loading="lazy" />
            </PreviewThumb>
          )}
        </LeftTop>

        <LeftFooter>
          <StatusPill>
            {project.confidential ? (
              <>
                <FiLock size={12} /> Enterprise NDA
              </>
            ) : project.paper ? (
              <>
                <FiAward size={12} /> IEEE Published
              </>
            ) : (
              <>
                <FiCode size={12} /> Full Build
              </>
            )}
          </StatusPill>
          <ViewMoreHint>
            Inspect Case Study <FiArrowUpRight size={15} />
          </ViewMoreHint>
        </LeftFooter>
      </LeftSection>

      <RightSection>
        <RightTag>Architecture &amp; Delivery</RightTag>
        <RightTitle>Key Implementations &amp; Tech Stack</RightTitle>

        <FeaturesList>
          {project.features?.map((feature, index) => (
            <FeatureItem key={index}>
              <IconWrapper>
                <MdCheckCircle />
              </IconWrapper>
              <span>{feature}</span>
            </FeatureItem>
          ))}
        </FeaturesList>

        <TagsContainer>
          {project.tags?.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </TagsContainer>
      </RightSection>
    </Card>
  );
};

export default ProjectCards;
