import React, { useState } from 'react';
import styled from 'styled-components';
import {
  experiences,
  skills,
  education,
  certifications,
  projects,
  hobbyProjects,
  academicProjects,
  publishedApps,
  npmPackages,
} from '../../data/constants';
import ExperienceCard from '../Cards/ExperienceCard';
import {
  FiBriefcase,
  FiCode,
  FiAward,
  FiVideo,
  FiCalendar,
  FiExternalLink,
  FiSmartphone,
  FiPackage,
  FiCopy,
  FiCheck,
  FiPlay,
  FiGlobe,
  FiLayers,
  FiGithub,
  FiMaximize2,
} from 'react-icons/fi';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 36px 28px 24px;
  position: relative;
  z-index: 1;

  @media (max-width: 640px) {
    padding: 24px 16px 18px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1240px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
`;

const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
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
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.7px;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;

  @media (max-width: 640px) {
    font-size: 25px;
  }
`;

const HubTabs = styled.div`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 5px;
  border-radius: 16px;
`;

const HubTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s ease;
  background: ${({ $active, theme }) => ($active ? theme.card : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.primary : theme.text_secondary)};
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadow : 'none')};

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  padding: 26px;
  box-shadow: ${({ theme }) => theme.shadow};

  @media (max-width: 640px) {
    padding: 18px;
    border-radius: 20px;
  }
`;

const TimelineList = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-left: 26px;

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
  }

  @media (max-width: 640px) {
    padding-left: 0;
    &::before {
      display: none;
    }
  }
`;

const SkillsToolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
`;

const SkillFilterPill = styled.button`
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid ${({ $active, theme }) => ($active ? theme.primary : theme.border)};
  background: ${({ $active, theme }) => ($active ? theme.primarySoft : theme.card_light)};
  color: ${({ $active, theme }) => ($active ? theme.primary : theme.text_secondary)};
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  align-items: stretch;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

const SkillDomainBox = styled.div`
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DomainHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DomainTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const DomainCount = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.chipBg};
  padding: 3px 9px;
  border-radius: 999px;
`;

const SkillPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const SkillChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 9px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.chipText};

  img {
    width: 15px;
    height: 15px;
    object-fit: contain;
  }
`;

const FallbackDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
`;

const EduGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
`;

const EduCard = styled.div`
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
`;

const EduTop = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const EduLogo = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 11px;
  object-fit: cover;
  border: 1px solid ${({ theme }) => theme.border};
`;

const EduFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const GradePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primarySoft};
  padding: 4px 10px;
  border-radius: 999px;
`;

const DemosLayout = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 18px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const DemoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 12px;
`;

const DemoCard = styled.div`
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
`;

const DemoTitle = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 15.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const MutedText = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 4px 0 0 0;
  line-height: 1.5;
`;

const DemoLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const DemoLinkPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 8px;
  background: ${({ $primary, theme }) => ($primary ? theme.primary : theme.primarySoft)};
  color: ${({ $primary, theme }) => ($primary ? '#FFFFFF' : theme.primary)};
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
  }
`;

const SmallActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const ArtifactCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ArtifactBox = styled.div`
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ArtifactRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
`;

const GroupSubHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const MiniChip = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.chipText};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 3px 8px;
  border-radius: 6px;
`;

const SkillBadgeItem = ({ item }) => {
  const [failed, setFailed] = useState(false);
  return (
    <SkillChip>
      {!failed && item.image ? (
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <FallbackDot />
      )}
      <span>{item.name}</span>
    </SkillChip>
  );
};

const CareerHub = ({ activeTab, setActiveTab, setOpenModal }) => {
  const [skillFilter, setSkillFilter] = useState('All');
  const [copiedPkg, setCopiedPkg] = useState('');

  const demoProjects = projects.filter((p) => p.demos?.length > 0);
  const filteredSkills =
    skillFilter === 'All' ? skills : skills.filter((s) => s.title === skillFilter);

  const handleCopy = (name, cmd) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd);
      setCopiedPkg(name);
      setTimeout(() => setCopiedPkg(''), 1800);
    }
  };

  return (
    <Container id="career-hub">
      <Wrapper>
        <HeaderRow>
          <SectionHeader>
            <Eyebrow>02 / Background &amp; Proof</Eyebrow>
            <Title>Experience, Stack, Hobbies &amp; Education</Title>
          </SectionHeader>

          <HubTabs role="tablist" aria-label="Career hub sections">
            <HubTabBtn
              type="button"
              $active={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
            >
              <FiBriefcase size={14} /> Experience
            </HubTabBtn>
            <HubTabBtn
              type="button"
              $active={activeTab === 'skills'}
              onClick={() => setActiveTab('skills')}
            >
              <FiCode size={14} /> Tech Stack
            </HubTabBtn>
            <HubTabBtn
              type="button"
              $active={activeTab === 'demos'}
              onClick={() => setActiveTab('demos')}
            >
              <FiVideo size={14} /> Demos &amp; npm
            </HubTabBtn>
            <HubTabBtn
              type="button"
              $active={activeTab === 'hobbies'}
              onClick={() => setActiveTab('hobbies')}
            >
              <FiLayers size={14} /> Hobbies &amp; Academic
            </HubTabBtn>
            <HubTabBtn
              type="button"
              $active={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
            >
              <FiAward size={14} /> Education
            </HubTabBtn>
          </HubTabs>
        </HeaderRow>

        <Panel>
          {activeTab === 'experience' && (
            <TimelineList>
              {experiences.map((experience, idx) => (
                <ExperienceCard
                  key={experience.id ?? idx}
                  experience={experience}
                  isCurrent={idx === 0}
                />
              ))}
            </TimelineList>
          )}

          {activeTab === 'skills' && (
            <div>
              <SkillsToolbar>
                <SkillFilterPill
                  type="button"
                  $active={skillFilter === 'All'}
                  onClick={() => setSkillFilter('All')}
                >
                  All Domains ({skills.length})
                </SkillFilterPill>
                {skills.map((cat) => (
                  <SkillFilterPill
                    key={cat.title}
                    type="button"
                    $active={skillFilter === cat.title}
                    onClick={() => setSkillFilter(cat.title)}
                  >
                    {cat.title}
                  </SkillFilterPill>
                ))}
              </SkillsToolbar>

              <SkillsGrid>
                {filteredSkills.map((category) => (
                  <SkillDomainBox key={category.title}>
                    <DomainHeader>
                      <DomainTitle>{category.title}</DomainTitle>
                      <DomainCount>{category.skills.length}</DomainCount>
                    </DomainHeader>
                    <SkillPills>
                      {category.skills.map((item, i) => (
                        <SkillBadgeItem key={item.name ?? i} item={item} />
                      ))}
                    </SkillPills>
                  </SkillDomainBox>
                ))}
              </SkillsGrid>
            </div>
          )}

          {activeTab === 'demos' && (
            <DemosLayout>
              <DemoGrid>
                {demoProjects.map((proj) => (
                  <DemoCard key={proj.id}>
                    <div>
                      <DemoTitle>{proj.title.split('—')[0].trim()}</DemoTitle>
                      <MutedText>{proj.description}</MutedText>
                    </div>
                    <DemoLinks>
                      {proj.demos.map((demo) => (
                        <DemoLinkPill
                          key={demo.url}
                          href={demo.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiPlay size={11} /> {demo.label} <FiExternalLink size={11} />
                        </DemoLinkPill>
                      ))}
                    </DemoLinks>
                  </DemoCard>
                ))}
              </DemoGrid>

              <ArtifactCol>
                <ArtifactBox>
                  <DomainTitle style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <FiSmartphone /> Published Store Apps (Play &amp; App Store)
                  </DomainTitle>
                  {publishedApps.map((app) => (
                    <ArtifactRow key={app.name}>
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: 700 }}>{app.name}</div>
                        <MutedText style={{ marginTop: '2px', fontSize: '12px' }}>
                          {app.subtitle}
                        </MutedText>
                      </div>
                      <DemoLinkPill href={app.playStore} target="_blank" rel="noreferrer">
                        Play Store <FiExternalLink size={11} />
                      </DemoLinkPill>
                    </ArtifactRow>
                  ))}
                </ArtifactBox>

                <ArtifactBox>
                  <DomainTitle style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <FiPackage /> Public npm Packages
                  </DomainTitle>
                  {npmPackages.map((pkg) => (
                    <ArtifactRow key={pkg.name}>
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: 700 }}>{pkg.name}</div>
                        <MutedText style={{ marginTop: '2px', fontSize: '12px' }}>
                          {pkg.tagline}
                        </MutedText>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                        <SkillFilterPill
                          type="button"
                          onClick={() => handleCopy(pkg.name, pkg.install)}
                          style={{ padding: '5px 9px', fontSize: '11px' }}
                        >
                          {copiedPkg === pkg.name ? <FiCheck /> : <FiCopy size={11} />}
                        </SkillFilterPill>
                        <DemoLinkPill href={pkg.url} target="_blank" rel="noreferrer">
                          npm <FiExternalLink size={11} />
                        </DemoLinkPill>
                      </div>
                    </ArtifactRow>
                  ))}
                </ArtifactBox>
              </ArtifactCol>
            </DemosLayout>
          )}

          {activeTab === 'hobbies' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <GroupSubHeader>
                  <DomainTitle>Hobby Projects (Live Full-Stack Builds)</DomainTitle>
                  <DomainCount>{hobbyProjects.length} projects</DomainCount>
                </GroupSubHeader>
                <DemoGrid style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
                  {hobbyProjects.map((proj) => (
                    <DemoCard key={proj.id}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                          <DemoTitle>{proj.title}</DemoTitle>
                          <DomainCount>{proj.date}</DomainCount>
                        </div>
                        <MutedText>{proj.description}</MutedText>
                      </div>
                      <SkillPills>
                        {proj.tags.slice(0, 5).map((t) => (
                          <MiniChip key={t}>{t}</MiniChip>
                        ))}
                      </SkillPills>
                      <DemoLinks>
                        {proj.liveUrl && (
                          <DemoLinkPill $primary href={proj.liveUrl} target="_blank" rel="noreferrer">
                            <FiGlobe size={11} /> Live App <FiExternalLink size={11} />
                          </DemoLinkPill>
                        )}
                        {proj.github && (
                          <DemoLinkPill href={proj.github} target="_blank" rel="noreferrer">
                            <FiGithub size={11} /> GitHub <FiExternalLink size={11} />
                          </DemoLinkPill>
                        )}
                        {setOpenModal && (
                          <SmallActionBtn
                            type="button"
                            onClick={() => setOpenModal({ state: true, project: proj })}
                          >
                            <FiMaximize2 size={11} /> Details
                          </SmallActionBtn>
                        )}
                      </DemoLinks>
                    </DemoCard>
                  ))}
                </DemoGrid>
              </div>

              <div>
                <GroupSubHeader>
                  <DomainTitle>Academic &amp; IEEE Research Projects</DomainTitle>
                  <DomainCount>{academicProjects.length} projects</DomainCount>
                </GroupSubHeader>
                <DemoGrid style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                  {academicProjects.map((proj) => (
                    <DemoCard key={proj.id}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                          <DemoTitle>{proj.title}</DemoTitle>
                          <DomainCount>{proj.date}</DomainCount>
                        </div>
                        <MutedText>{proj.description}</MutedText>
                      </div>
                      <SkillPills>
                        {proj.tags.slice(0, 4).map((t) => (
                          <MiniChip key={t}>{t}</MiniChip>
                        ))}
                      </SkillPills>
                      <DemoLinks>
                        {proj.paper && (
                          <DemoLinkPill $primary href={proj.paper} target="_blank" rel="noreferrer">
                            <FiAward size={11} /> IEEE Paper <FiExternalLink size={11} />
                          </DemoLinkPill>
                        )}
                        {setOpenModal && (
                          <SmallActionBtn
                            type="button"
                            onClick={() => setOpenModal({ state: true, project: proj })}
                          >
                            <FiMaximize2 size={11} /> Details
                          </SmallActionBtn>
                        )}
                      </DemoLinks>
                    </DemoCard>
                  ))}
                </DemoGrid>
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <EduGrid>
                {education.map((item) => (
                  <EduCard key={item.id}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <EduTop>
                        <EduLogo src={item.img} alt={item.school} loading="lazy" />
                        <div>
                          <div style={{ fontSize: '15.5px', fontWeight: 700 }}>{item.school}</div>
                          <MutedText style={{ marginTop: '2px', fontSize: '12.5px' }}>
                            {item.degree}
                          </MutedText>
                        </div>
                      </EduTop>
                      <MutedText style={{ fontSize: '13.5px', margin: 0 }}>{item.desc}</MutedText>
                    </div>
                    <EduFooter>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12px',
                        }}
                      >
                        <FiCalendar size={12} /> {item.date}
                      </span>
                      {item.grade && (
                        <GradePill>
                          <FiAward size={12} /> {item.grade}
                        </GradePill>
                      )}
                    </EduFooter>
                  </EduCard>
                ))}
              </EduGrid>

              <ArtifactBox>
                <DomainTitle style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <FiAward /> Certifications &amp; IEEE Publication
                </DomainTitle>
                <DemoGrid>
                  {certifications.map((cert) => (
                    <ArtifactRow key={cert.title}>
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: 700 }}>{cert.title}</div>
                        <MutedText style={{ marginTop: '2px', fontSize: '12px' }}>
                          {cert.issuer} · {cert.date}
                        </MutedText>
                      </div>
                      {cert.url && (
                        <DemoLinkPill href={cert.url} target="_blank" rel="noreferrer">
                          IEEE <FiExternalLink size={11} />
                        </DemoLinkPill>
                      )}
                    </ArtifactRow>
                  ))}
                </DemoGrid>
              </ArtifactBox>
            </div>
          )}
        </Panel>
      </Wrapper>
    </Container>
  );
};

export default CareerHub;
