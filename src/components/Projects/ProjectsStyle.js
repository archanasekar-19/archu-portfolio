import styled from 'styled-components';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 28px 28px 20px;

  @media (max-width: 640px) {
    padding: 20px 16px;
  }
`;

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1240px;
  gap: 20px;
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
  gap: 18px;
  flex-wrap: wrap;
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Eyebrow = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
`;

export const Title = styled.h2`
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

export const Subtitle = styled.p`
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 660px;
  line-height: 1.5;
  margin: 0;
`;

export const ToggleButtonGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 4px;
  border-radius: 999px;
  flex-wrap: wrap;
`;

export const ToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  transition: all 0.2s ease;
  background: ${({ $active, theme }) => ($active ? theme.card : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.text_primary : theme.text_secondary)};
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadow : 'none')};

  span.count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 2px 7px;
    border-radius: 999px;
    background: ${({ $active, theme }) => ($active ? theme.primarySoft : theme.border)};
    color: ${({ $active, theme }) => ($active ? theme.primary : theme.text_muted)};
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }
`;

export const Workbench = styled.div`
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 20px;
  align-items: stretch;

  @media (max-width: 1024px) {
    grid-template-columns: 300px 1fr;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const SelectorRail = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  padding: 14px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;

  @media (max-width: 860px) {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 10px;
    gap: 10px;
  }
`;

export const SelectorItem = styled.button`
  width: 100%;
  flex: 1;
  text-align: left;
  border: 1px solid ${({ $active, theme }) => ($active ? theme.primary : theme.border)};
  background: ${({ $active, theme }) => ($active ? theme.primarySoft : theme.card_light)};
  border-radius: 14px;
  padding: 12px 14px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ $active, theme }) => ($active ? theme.primarySoft : theme.surfaceHover)};
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 860px) {
    min-width: 225px;
    flex: 0 0 auto;
  }
`;

export const SelectorTitle = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: ${({ $active, theme }) => ($active ? theme.primary : theme.text_primary)};
  line-height: 1.3;
`;

export const SelectorBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
`;

export const MiniTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  background: ${({ $tone, theme }) =>
    $tone === 'primary' ? theme.primarySoft : theme.chipBg};
  color: ${({ $tone, theme }) =>
    $tone === 'primary' ? theme.primary : theme.text_secondary};
  border: 1px solid ${({ theme }) => theme.border};
`;

export const SpotlightCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;

  @media (max-width: 640px) {
    padding: 20px;
    border-radius: 20px;
  }
`;

export const SpotlightTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

export const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

export const CategoryPill = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primarySoft};
  padding: 5px 11px;
  border-radius: 999px;
  text-transform: uppercase;
`;

export const StepperGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card_light};
  color: ${({ theme }) => theme.text_primary};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
  }
`;

export const CircleNavBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.primary};
  background: transparent;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
  }
`;

export const TitleDivider = styled.div`
  width: 100%;
  height: 2px;
  background: linear-gradient(to right, ${({ theme }) => theme.primary} 0%, ${({ theme }) => theme.border} 100%);
  border-radius: 999px;
`;

export const ProgressTrack = styled.div`
  width: 100%;
  height: 3px;
  background: ${({ theme }) => theme.chipBg};
  border-radius: 999px;
  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;
  width: ${({ $pct }) => `${$pct}%`};
  background: ${({ theme }) => theme.primary};
  border-radius: 999px;
  transition: width 0.25s ease;
`;

export const HeroRow = styled.div`
  display: flex;
  gap: 18px;
  align-items: center;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const ThumbBox = styled.div`
  width: 150px;
  height: 98px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card_light};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 640px) {
    width: 100%;
    height: 160px;
  }
`;

export const SpotlightTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 6px 0;
  line-height: 1.25;

  @media (max-width: 640px) {
    font-size: 20px;
  }
`;

export const SpotlightDesc = styled.p`
  font-size: 14.5px;
  line-height: 1.58;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

export const LinksStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
`;

export const DemoGroupLabel = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: ${({ theme }) => theme.text_muted};
  margin-right: 2px;
`;

export const DemoSplitPill = styled.div`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid ${({ $active, theme }) => ($active ? theme.primary : theme.border)};
  background: ${({ $active, theme }) => ($active ? theme.primary : theme.card)};
  transition: all 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const DemoPlayHalf = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border: none;
  background: transparent;
  color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.text_primary)};
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;

  svg {
    color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.primary)};
  }
`;

export const DemoExtHalf = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 7px 10px;
  border-left: 1px solid ${({ $active, theme }) => ($active ? 'rgba(255,255,255,0.28)' : theme.border)};
  color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.text_muted)};
  text-decoration: none;
  font-size: 12px;
  transition: color 0.18s ease, background 0.18s ease;

  &:hover {
    color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.primary)};
    background: ${({ $active, theme }) => ($active ? 'rgba(0,0,0,0.08)' : theme.primarySoft)};
  }
`;

export const LayersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const LayerCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 16px 18px;
`;

export const LayerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.9px;
  color: ${({ theme }) => theme.primary};
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

export const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 9px;
  background: ${({ $primary, theme }) => ($primary ? theme.primary : theme.card)};
  color: ${({ $primary, theme }) => ($primary ? '#FFFFFF' : theme.text_primary)};
  border: 1px solid ${({ $primary, theme }) => ($primary ? 'transparent' : theme.border)};
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.18s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.primary};
    color: ${({ $primary, theme }) => ($primary ? '#FFFFFF' : theme.primary)};
  }
`;

export const InlinePlayBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 999px;
  background: ${({ $active, theme }) => ($active ? theme.primary : theme.primarySoft)};
  color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.primary)};
  border: 1px solid ${({ theme }) => theme.primary};
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
    transform: translateY(-1px);
  }
`;

export const VideoEmbedBox = styled.div`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  background: #000000;
  aspect-ratio: 16 / 9;

  iframe {
    width: 100%;
    height: 100%;
    border: none;
    display: block;
  }
`;

export const FeaturesBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 18px 20px;
`;

export const SubLabel = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.9px;
  color: ${({ theme }) => theme.primary};
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.8px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.55;
`;

export const CheckWrap = styled.span`
  color: ${({ theme }) => theme.primary};
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 2px;
  display: flex;
`;

export const TagsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.border};
  margin-top: auto;
`;

export const TechChip = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.chipText};
  background: ${({ theme }) => theme.primarySoft};
  border: 1px solid ${({ theme }) => theme.borderHover};
  padding: 5px 10px;
  border-radius: 8px;
`;
