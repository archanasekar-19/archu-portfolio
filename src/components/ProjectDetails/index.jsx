import { Modal } from '@mui/material';
import React, { useState } from 'react';
import styled from 'styled-components';
import {
  FiX,
  FiLock,
  FiArrowUpRight,
  FiGithub,
  FiFileText,
  FiCalendar,
  FiPlay,
  FiSmartphone,
  FiPackage,
  FiGlobe,
} from 'react-icons/fi';
import { MdCheckCircle } from 'react-icons/md';
import { getVideoEmbedUrl } from '../Projects';

const BackdropContainer = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  inset: 0;
  background-color: rgba(9, 11, 16, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 32px 16px;
`;

const Wrapper = styled.div`
  max-width: 860px;
  width: 100%;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  position: relative;
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);

  @media only screen and (max-width: 600px) {
    padding: 20px 16px;
    border-radius: 20px;
  }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const CategoryPill = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primarySoft};
  padding: 5px 12px;
  border-radius: 999px;
`;

const DatePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.chipBg};
  padding: 5px 12px;
  border-radius: 999px;
`;

const CloseBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card_light};
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const MediaFrame = styled.div`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card_light};
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 360px;

  img {
    width: ${({ $isPortraitGif }) => ($isPortraitGif ? 'auto' : '100%')};
    max-width: 100%;
    max-height: 350px;
    object-fit: contain;
    display: block;
  }
`;

const VideoBox = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  background: #000000;

  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;

  @media only screen and (max-width: 600px) {
    font-size: 21px;
  }
`;

const Desc = styled.p`
  font-size: 15px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.chipText};
  padding: 5px 11px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.primarySoft};
  border: 1px solid ${({ theme }) => theme.borderHover};
`;

const FeaturesContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FeaturesTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
`;

const CheckIcon = styled.span`
  color: ${({ theme }) => theme.accent};
  font-size: 17px;
  flex-shrink: 0;
  margin-top: 2px;
  display: flex;
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const ConfidentialNote = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.chipBg};
  padding: 8px 12px;
  border-radius: 10px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const ActionButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ $secondary, theme }) => ($secondary ? theme.text_primary : '#FFFFFF')};
  padding: 9px 15px;
  border-radius: 10px;
  background-color: ${({ $secondary, theme }) => ($secondary ? theme.chipBg : theme.primary)};
  border: 1px solid ${({ $secondary, theme }) => ($secondary ? theme.border : 'transparent')};
  cursor: pointer;
  text-decoration: none;
`;

const PlayToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.primary)};
  padding: 9px 15px;
  border-radius: 10px;
  background-color: ${({ $active, theme }) => ($active ? theme.primary : theme.primarySoft)};
  border: 1px solid ${({ theme }) => theme.primary};
  cursor: pointer;
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const [videoUrl, setVideoUrl] = useState(null);
  const project = openModal?.project;
  if (!project) return null;

  const isPortraitGif =
    project?.image?.endsWith('.gif') && !project?.image?.includes('nsk-gif');
  const embedUrl = getVideoEmbedUrl(videoUrl);

  const closeModal = () => {
    setVideoUrl(null);
    setOpenModal({ state: false, project: null });
  };

  return (
    <Modal open={true} onClose={closeModal}>
      <BackdropContainer onClick={closeModal}>
        <Wrapper onClick={(e) => e.stopPropagation()}>
          <TopBar>
            <BadgeRow>
              <CategoryPill>
                {project.category === 'professional' ? 'Enterprise Product' : 'Research & Build'}
              </CategoryPill>
              <DatePill>
                <FiCalendar size={12} /> {project.date}
              </DatePill>
            </BadgeRow>
            <CloseBtn type="button" aria-label="Close modal" onClick={closeModal}>
              <FiX />
            </CloseBtn>
          </TopBar>

          {embedUrl ? (
            <VideoBox>
              <iframe
                src={embedUrl}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </VideoBox>
          ) : (
            project.image && (
              <MediaFrame $isPortraitGif={isPortraitGif}>
                <img src={project.image} alt={project.title} />
              </MediaFrame>
            )
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Title>{project.title}</Title>
            <Desc>{project.description}</Desc>
          </div>

          <Tags>
            {project.tags?.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </Tags>

          {(project.frontendFeatures || project.backendFeatures) ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {project.frontendFeatures && (
                <FeaturesContainer>
                  <FeaturesTitle>{project.leftLayerTitle || 'Frontend & Client UX'}</FeaturesTitle>
                  {project.frontendFeatures.map((feature, index) => (
                    <FeatureItem key={index}>
                      <CheckIcon>
                        <MdCheckCircle />
                      </CheckIcon>
                      <span>{feature}</span>
                    </FeatureItem>
                  ))}
                </FeaturesContainer>
              )}
              {project.backendFeatures && (
                <FeaturesContainer>
                  <FeaturesTitle>{project.rightLayerTitle || 'Backend, APIs & DevOps'}</FeaturesTitle>
                  {project.backendFeatures.map((feature, index) => (
                    <FeatureItem key={index}>
                      <CheckIcon>
                        <MdCheckCircle />
                      </CheckIcon>
                      <span>{feature}</span>
                    </FeatureItem>
                  ))}
                </FeaturesContainer>
              )}
            </div>
          ) : (
            project?.features && (
              <FeaturesContainer>
                <FeaturesTitle>What I Architected &amp; Implemented</FeaturesTitle>
                {project.features.map((feature, index) => (
                  <FeatureItem key={index}>
                    <CheckIcon>
                      <MdCheckCircle />
                    </CheckIcon>
                    <span>{feature}</span>
                  </FeatureItem>
                ))}
              </FeaturesContainer>
            )
          )}

          <FooterRow>
            {project.confidential && (
              <ConfidentialNote>
                <FiLock size={13} /> Private company repository (NDA)
              </ConfidentialNote>
            )}
            <ButtonGroup>
              {project.productUrl && (
                <ActionButton $secondary href={project.productUrl} target="_blank" rel="noreferrer">
                  <FiGlobe size={14} /> Live Production <FiArrowUpRight size={13} />
                </ActionButton>
              )}
              {project.liveUrl && (
                <ActionButton href={project.liveUrl} target="_blank" rel="noreferrer">
                  <FiGlobe size={14} /> Launch Live App <FiArrowUpRight size={13} />
                </ActionButton>
              )}
              {project.demos?.map((demo) => {
                const isActive = videoUrl === demo.url;
                return (
                  <React.Fragment key={demo.url}>
                    <PlayToggleBtn
                      type="button"
                      $active={isActive}
                      onClick={() => setVideoUrl(isActive ? null : demo.url)}
                    >
                      <FiPlay size={13} /> {isActive ? 'Show Preview Image' : `Play ${demo.label}`}
                    </PlayToggleBtn>
                    <ActionButton $secondary href={demo.url} target="_blank" rel="noreferrer">
                      Open <FiArrowUpRight size={13} />
                    </ActionButton>
                  </React.Fragment>
                );
              })}

              {project.npmUrl && (
                <ActionButton href={project.npmUrl} target="_blank" rel="noreferrer">
                  <FiPackage size={14} /> npm Package <FiArrowUpRight size={13} />
                </ActionButton>
              )}

              {project.storeLinks?.map((app) => (
                <ActionButton key={app.url} href={app.url} target="_blank" rel="noreferrer">
                  <FiSmartphone size={14} /> {app.label} <FiArrowUpRight size={13} />
                </ActionButton>
              ))}

              {project.github && (
                <ActionButton $secondary href={project.github} target="_blank" rel="noreferrer">
                  <FiGithub size={14} /> View Code <FiArrowUpRight size={13} />
                </ActionButton>
              )}

              {project.paper && (
                <ActionButton href={project.paper} target="_blank" rel="noreferrer">
                  <FiFileText size={14} /> IEEE Publication <FiArrowUpRight size={13} />
                </ActionButton>
              )}
            </ButtonGroup>
          </FooterRow>
        </Wrapper>
      </BackdropContainer>
    </Modal>
  );
};

export default ProjectDetails;
