import React, { useState } from 'react';
import {
  Container,
  Wrapper,
  HeaderContainer,
  SectionHeader,
  Eyebrow,
  Title,
  Subtitle,
  Workbench,
  SelectorRail,
  SelectorItem,
  SelectorTitle,
  SelectorBadges,
  MiniTag,
  SpotlightCard,
  SpotlightTop,
  BadgeRow,
  CategoryPill,
  StepperGroup,
  IconBtn,
  CircleNavBtn,
  TitleDivider,
  ProgressTrack,
  ProgressFill,
  HeroRow,
  ThumbBox,
  SpotlightTitle,
  SpotlightDesc,
  LinksStrip,
  DemoGroupLabel,
  DemoSplitPill,
  DemoPlayHalf,
  DemoExtHalf,
  ActionLink,
  VideoEmbedBox,
  LayersGrid,
  LayerCard,
  LayerHeader,
  FeaturesBox,
  SubLabel,
  FeatureItem,
  CheckWrap,
  TagsWrap,
  TechChip,
} from './ProjectsStyle';
import { projects } from '../../data/constants';
import { MdCheckCircle } from 'react-icons/md';
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiPlay,
  FiArrowUpRight,
  FiSmartphone,
  FiPackage,
  FiLock,
  FiCopy,
  FiCheck,
  FiX,
  FiLayout,
  FiServer,
  FiGlobe,
} from 'react-icons/fi';

export const getVideoEmbedUrl = (url) => {
  if (!url) return null;
  try {
    if (url.includes('loom.com/share/')) {
      const id = url.split('loom.com/share/')[1].split(/[?#]/)[0];
      return `https://www.loom.com/embed/${id}`;
    }
    if (url.includes('youtu.be/')) {
      const [id, query] = url.split('youtu.be/')[1].split('?');
      return `https://www.youtube.com/embed/${id}${query ? `?${query}` : ''}`;
    }
    if (url.includes('youtube.com/watch')) {
      const parsed = new URL(url);
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
  } catch {
    return null;
  }
  return null;
};

const Projects = ({ setOpenModal }) => {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const currentIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === selectedId)
  );
  const activeProject = projects[currentIndex] || projects[0];

  const handleSelectProject = (id) => {
    setSelectedId(id);
    setActiveVideoUrl(null);
  };

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + projects.length) % projects.length;
    handleSelectProject(projects[nextIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % projects.length;
    handleSelectProject(projects[nextIdx].id);
  };

  const handleCopyNpm = (cmd) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    }
  };

  const embedUrl = getVideoEmbedUrl(activeVideoUrl);

  return (
    <Container id="projects">
      <Wrapper>
        <HeaderContainer>
          <SectionHeader>
            <Eyebrow>01 / Enterprise Products &amp; SDKs</Eyebrow>
            <Title>Enterprise Products &amp; Architecture</Title>
            <Subtitle>
              Full-stack enterprise products built across Next.js, NestJS microservices, AI workflows, cloud CI/CD, and public npm SDKs.
            </Subtitle>
          </SectionHeader>
        </HeaderContainer>

        <Workbench>
          <SelectorRail aria-label="Enterprise projects">
            {projects.map((project) => {
              const isActive = project.id === activeProject?.id;
              return (
                <SelectorItem
                  key={project.id}
                  type="button"
                  $active={isActive}
                  onClick={() => handleSelectProject(project.id)}
                >
                  <SelectorTitle $active={isActive}>{project.title}</SelectorTitle>
                  <SelectorBadges>
                    {project.demos?.length > 0 && (
                      <MiniTag $tone="primary">
                        <FiPlay size={9} /> {project.demos.length > 1 ? `${project.demos.length} Demos` : 'Demo'}
                      </MiniTag>
                    )}
                    {project.npmUrl && (
                      <MiniTag $tone="primary">
                        <FiPackage size={9} /> npm
                      </MiniTag>
                    )}
                    {project.storeLinks?.length > 0 && (
                      <MiniTag $tone="primary">
                        <FiSmartphone size={9} /> {project.storeLinks.length} Store Apps
                      </MiniTag>
                    )}
                    {project.productUrl && !project.demos && !project.npmUrl && !project.storeLinks && (
                      <MiniTag $tone="primary">
                        <FiGlobe size={9} /> Live Site
                      </MiniTag>
                    )}
                    {!project.demos && !project.npmUrl && !project.storeLinks && !project.productUrl && (
                      <MiniTag>{project.date}</MiniTag>
                    )}
                  </SelectorBadges>
                </SelectorItem>
              );
            })}
          </SelectorRail>

          {activeProject && (
            <SpotlightCard>
              <SpotlightTop>
                <BadgeRow>
                  <CategoryPill>Enterprise Product</CategoryPill>
                  <MiniTag>{activeProject.date}</MiniTag>
                  {activeProject.confidential && (
                    <MiniTag>
                      <FiLock size={10} /> Private Repo (NDA)
                    </MiniTag>
                  )}
                </BadgeRow>

                <StepperGroup>
                  <MiniTag style={{ marginRight: '4px' }}>
                    {currentIndex + 1} / {projects.length}
                  </MiniTag>
                  <CircleNavBtn type="button" onClick={handlePrev} aria-label="Previous project">
                    <FiChevronLeft size={16} />
                  </CircleNavBtn>
                  <CircleNavBtn type="button" onClick={handleNext} aria-label="Next project">
                    <FiChevronRight size={16} />
                  </CircleNavBtn>
                  <IconBtn
                    type="button"
                    onClick={() => setOpenModal({ state: true, project: activeProject })}
                    title="Expand full view"
                  >
                    <FiMaximize2 size={13} /> Full View
                  </IconBtn>
                </StepperGroup>
              </SpotlightTop>

              <ProgressTrack>
                <ProgressFill $pct={((currentIndex + 1) / projects.length) * 100} />
              </ProgressTrack>

              <HeroRow>
                {activeProject.image && (
                  <ThumbBox
                    onClick={() => setOpenModal({ state: true, project: activeProject })}
                    title="Click to enlarge"
                  >
                    <img src={activeProject.image} alt={activeProject.title} />
                  </ThumbBox>
                )}
                <div style={{ flex: 1 }}>
                  <SpotlightTitle>{activeProject.title}</SpotlightTitle>
                  <SpotlightDesc>{activeProject.description}</SpotlightDesc>
                </div>
              </HeroRow>

              <TitleDivider />

              {(activeProject.productUrl ||
                activeProject.demos?.length > 0 ||
                activeProject.storeLinks?.length > 0 ||
                activeProject.npmUrl) && (
                <LinksStrip>
                  {activeProject.productUrl && (
                    <ActionLink href={activeProject.productUrl} target="_blank" rel="noreferrer">
                      <FiGlobe size={13} /> Live Production <FiArrowUpRight size={13} />
                    </ActionLink>
                  )}
                  {activeProject.demos?.length > 0 && (
                    <DemoGroupLabel>
                      {activeProject.demos.length > 1 ? 'Walkthroughs:' : 'Video Demo:'}
                    </DemoGroupLabel>
                  )}
                  {activeProject.demos?.map((demo) => {
                    const isPlaying = activeVideoUrl === demo.url;
                    return (
                      <DemoSplitPill key={demo.url} $active={isPlaying}>
                        <DemoPlayHalf
                          type="button"
                          $active={isPlaying}
                          onClick={() =>
                            setActiveVideoUrl(isPlaying ? null : demo.url)
                          }
                        >
                          {isPlaying ? <FiX size={13} /> : <FiPlay size={12} />}
                          {isPlaying ? 'Hide Video' : demo.label}
                        </DemoPlayHalf>
                        <DemoExtHalf
                          $active={isPlaying}
                          href={demo.url}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${demo.label} on ${demo.platform === 'loom' ? 'Loom' : 'YouTube'}`}
                        >
                          <FiArrowUpRight size={13} />
                        </DemoExtHalf>
                      </DemoSplitPill>
                    );
                  })}

                  {activeProject.npmUrl && (
                    <>
                      <ActionLink $primary href={activeProject.npmUrl} target="_blank" rel="noreferrer">
                        <FiPackage size={13} /> npm: {activeProject.npmCommand.replace('npm i ', '')} <FiArrowUpRight size={13} />
                      </ActionLink>
                      <IconBtn
                        type="button"
                        onClick={() => handleCopyNpm(activeProject.npmCommand)}
                      >
                        {copiedCmd ? <FiCheck /> : <FiCopy size={12} />}
                        {copiedCmd ? 'Copied!' : activeProject.npmCommand}
                      </IconBtn>
                    </>
                  )}

                  {activeProject.storeLinks?.map((app) => (
                    <ActionLink key={app.url} $primary href={app.url} target="_blank" rel="noreferrer">
                      <FiSmartphone size={13} /> {app.label} <FiArrowUpRight size={13} />
                    </ActionLink>
                  ))}
                </LinksStrip>
              )}

              {embedUrl && (
                <VideoEmbedBox>
                  <iframe
                    src={embedUrl}
                    title={`${activeProject.title} Product Demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </VideoEmbedBox>
              )}

              {activeProject.frontendFeatures || activeProject.backendFeatures ? (
                <LayersGrid>
                  {activeProject.frontendFeatures && (
                    <LayerCard>
                      <LayerHeader>
                        <FiLayout size={13} /> {activeProject.leftLayerTitle || 'Frontend & Client UX'}
                      </LayerHeader>
                      {activeProject.frontendFeatures.map((feature, index) => (
                        <FeatureItem key={index}>
                          <CheckWrap>
                            <MdCheckCircle />
                          </CheckWrap>
                          <span>{feature}</span>
                        </FeatureItem>
                      ))}
                    </LayerCard>
                  )}

                  {activeProject.backendFeatures && (
                    <LayerCard>
                      <LayerHeader>
                        <FiServer size={13} /> {activeProject.rightLayerTitle || 'Backend, APIs & CI/CD'}
                      </LayerHeader>
                      {activeProject.backendFeatures.map((feature, index) => (
                        <FeatureItem key={index}>
                          <CheckWrap>
                            <MdCheckCircle />
                          </CheckWrap>
                          <span>{feature}</span>
                        </FeatureItem>
                      ))}
                    </LayerCard>
                  )}
                </LayersGrid>
              ) : (
                <FeaturesBox>
                  <SubLabel>What I Architected &amp; Implemented</SubLabel>
                  {activeProject.features?.map((feature, index) => (
                    <FeatureItem key={index}>
                      <CheckWrap>
                        <MdCheckCircle />
                      </CheckWrap>
                      <span>{feature}</span>
                    </FeatureItem>
                  ))}
                </FeaturesBox>
              )}

              <TagsWrap>
                {activeProject.tags?.map((tag, index) => (
                  <TechChip key={index}>{tag}</TechChip>
                ))}
              </TagsWrap>
            </SpotlightCard>
          )}
        </Workbench>
      </Wrapper>
    </Container>
  );
};

export default Projects;
