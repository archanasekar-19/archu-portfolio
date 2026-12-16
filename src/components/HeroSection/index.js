import React, { useState } from 'react';
import {
  HeroSectionWrapper,
  HeroContainer,
  HeroLeftCard,
  TopMetaRow,
  AvailabilityBadge,
  PulseDot,
  LocationTag,
  IdentityRow,
  Avatar,
  IdentityText,
  NameHeading,
  RolePill,
  HeroTitle,
  HeroSummary,
  ActionRow,
  PrimaryCTA,
  SecondaryCTA,
  QuickLinks,
  QuickLinkPill,
  HeroRightColumn,
  MetricsGrid,
  MetricCard,
  MetricValue,
  MetricLabel,
  FocusCard,
  TabBar,
  TabBtn,
  FocusList,
  FocusItem,
  FocusLeft,
  FocusIcon,
  FocusText,
  FocusTitle,
  FocusSub,
  MiniActionBtn,
  CopyCodeBtn,
} from './HeroStyle';
import { Bio, publishedApps, npmPackages } from '../../data/constants';
import Typewriter from 'typewriter-effect';
import {
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiFileText,
  FiLayers,
  FiServer,
  FiCpu,
  FiSmartphone,
  FiPackage,
  FiArrowUpRight,
} from 'react-icons/fi';
import achuImg from '../../images/achu.jpg';

const HeroSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPkg, setCopiedPkg] = useState('');
  const [rightTab, setRightTab] = useState('focus');

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(Bio.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleCopyInstall = (pkgName, cmd) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd);
      setCopiedPkg(pkgName);
      setTimeout(() => setCopiedPkg(''), 1800);
    }
  };

  return (
    <HeroSectionWrapper id="about">
      <HeroContainer>
        <HeroLeftCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <TopMetaRow>
              <AvailabilityBadge>
                <PulseDot /> Open to Full Stack, Frontend &amp; Backend Roles
              </AvailabilityBadge>
              <LocationTag>
                <FiMapPin size={13} /> {Bio.location}
              </LocationTag>
            </TopMetaRow>

            <IdentityRow>
              <Avatar src={achuImg} alt={Bio.name} />
              <IdentityText>
                <NameHeading>{Bio.name}</NameHeading>
                <RolePill>
                  <span>&gt;_</span>
                  <Typewriter
                    options={{
                      strings: Bio.roles,
                      autoStart: true,
                      loop: true,
                      delay: 42,
                      deleteSpeed: 24,
                    }}
                  />
                </RolePill>
              </IdentityText>
            </IdentityRow>

            <HeroTitle>
              Building scalable <span className="highlight">full-stack SaaS</span>, AI workflows &amp; enterprise web apps.
            </HeroTitle>

            <HeroSummary>{Bio.description}</HeroSummary>

            <ActionRow>
              <PrimaryCTA href="#projects">
                Explore Interactive Projects <FiArrowRight />
              </PrimaryCTA>
              <SecondaryCTA type="button" onClick={handleCopyEmail}>
                {copiedEmail ? <FiCheck /> : <FiCopy />}
                {copiedEmail ? 'Copied!' : Bio.email}
              </SecondaryCTA>
            </ActionRow>
          </div>

          <QuickLinks>
            <QuickLinkPill href={Bio.github} target="_blank" rel="noreferrer">
              <FiGithub size={14} /> GitHub <FiArrowUpRight size={12} />
            </QuickLinkPill>
            <QuickLinkPill href={Bio.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin size={14} /> LinkedIn <FiArrowUpRight size={12} />
            </QuickLinkPill>
            <QuickLinkPill href={Bio.resume} target="_blank" rel="noreferrer">
              <FiFileText size={14} /> Résumé <FiArrowUpRight size={12} />
            </QuickLinkPill>
          </QuickLinks>
        </HeroLeftCard>

        <HeroRightColumn>
          <MetricsGrid>
            <MetricCard>
              <MetricValue>
                3<span>+ yrs</span>
              </MetricValue>
              <MetricLabel>Full Stack Web, Backend &amp; Mobile</MetricLabel>
            </MetricCard>
            <MetricCard>
              <MetricValue>
                10<span>+</span>
              </MetricValue>
              <MetricLabel>Enterprise SaaS Products &amp; SDKs</MetricLabel>
            </MetricCard>
            <MetricCard>
              <MetricValue>
                2 <span>npm</span>
              </MetricValue>
              <MetricLabel>Public SDKs (sonic-widget &amp; license-bb)</MetricLabel>
            </MetricCard>
            <MetricCard>
              <MetricValue>
                IEEE <span>&apos;23</span>
              </MetricValue>
              <MetricLabel>Published ML Research Paper</MetricLabel>
            </MetricCard>
          </MetricsGrid>

          <FocusCard>
            <TabBar role="tablist" aria-label="Engineering highlights switcher">
              <TabBtn
                type="button"
                $active={rightTab === 'focus'}
                onClick={() => setRightTab('focus')}
              >
                Full-Stack Focus
              </TabBtn>
              <TabBtn
                type="button"
                $active={rightTab === 'npm'}
                onClick={() => setRightTab('npm')}
              >
                Public npm (2)
              </TabBtn>
              <TabBtn
                type="button"
                $active={rightTab === 'apps'}
                onClick={() => setRightTab('apps')}
              >
                Store Apps (3)
              </TabBtn>
            </TabBar>

            {rightTab === 'focus' && (
              <FocusList>
                <FocusItem>
                  <FocusLeft>
                    <FocusIcon><FiLayers /></FocusIcon>
                    <FocusText>
                      <FocusTitle>Frontend Architecture</FocusTitle>
                      <FocusSub>React.js, Next.js, Vite, TypeScript, React Flow, Tiptap, Redux/Zustand</FocusSub>
                    </FocusText>
                  </FocusLeft>
                </FocusItem>
                <FocusItem>
                  <FocusLeft>
                    <FocusIcon><FiServer /></FocusIcon>
                    <FocusText>
                      <FocusTitle>Backend, Databases &amp; Multi-Cloud CI/CD</FocusTitle>
                      <FocusSub>Node.js, NestJS, Python, FastAPI, Pydantic, ASP.NET Core, MySQL, MS-SQL, PostgreSQL, MongoDB, JWT, Kafka/RabbitMQ, AWS/GCP/Azure/Firebase, GitHub Actions</FocusSub>
                    </FocusText>
                  </FocusLeft>
                </FocusItem>
                <FocusItem>
                  <FocusLeft>
                    <FocusIcon><FiCpu /></FocusIcon>
                    <FocusText>
                      <FocusTitle>AI Workflows &amp; Mobile</FocusTitle>
                      <FocusSub>LangChain, RAG, MCP, BPMN + React Native, Swift &amp; Kotlin</FocusSub>
                    </FocusText>
                  </FocusLeft>
                </FocusItem>
              </FocusList>
            )}

            {rightTab === 'npm' && (
              <FocusList>
                {npmPackages.map((pkg) => (
                  <FocusItem key={pkg.name}>
                    <FocusLeft>
                      <FocusIcon>
                        <FiPackage />
                      </FocusIcon>
                      <FocusText>
                        <FocusTitle>{pkg.name}</FocusTitle>
                        <FocusSub>{pkg.tagline}</FocusSub>
                      </FocusText>
                    </FocusLeft>
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <CopyCodeBtn
                        type="button"
                        onClick={() => handleCopyInstall(pkg.name, pkg.install)}
                        title={`Copy: ${pkg.install}`}
                      >
                        {copiedPkg === pkg.name ? <FiCheck /> : <FiCopy size={11} />}
                        {copiedPkg === pkg.name ? 'Copied' : pkg.install}
                      </CopyCodeBtn>
                      <MiniActionBtn href={pkg.url} target="_blank" rel="noreferrer">
                        npm <FiArrowUpRight size={12} />
                      </MiniActionBtn>
                    </div>
                  </FocusItem>
                ))}
              </FocusList>
            )}

            {rightTab === 'apps' && (
              <FocusList>
                {publishedApps.map((app) => (
                  <FocusItem key={app.name}>
                    <FocusLeft>
                      <FocusIcon>
                        <FiSmartphone />
                      </FocusIcon>
                      <FocusText>
                        <FocusTitle>{app.name}</FocusTitle>
                        <FocusSub>{app.subtitle} · {app.platform}</FocusSub>
                      </FocusText>
                    </FocusLeft>
                    <MiniActionBtn href={app.playStore} target="_blank" rel="noreferrer">
                      Play Store <FiArrowUpRight size={12} />
                    </MiniActionBtn>
                  </FocusItem>
                ))}
              </FocusList>
            )}
          </FocusCard>
        </HeroRightColumn>
      </HeroContainer>
    </HeroSectionWrapper>
  );
};

export default HeroSection;
