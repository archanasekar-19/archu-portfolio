import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(217, 119, 66, 0.55);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(217, 119, 66, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(217, 119, 66, 0);
  }
`;

export const HeroSectionWrapper = styled.section`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 28px 28px 20px;

  @media (max-width: 640px) {
    padding: 20px 16px 16px;
  }
`;

export const HeroContainer = styled.div`
  width: 100%;
  max-width: 1240px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  align-items: stretch;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const HeroLeftCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 26px;
  padding: 34px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -120px;
    right: -120px;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, ${({ theme }) => theme.primarySoft} 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 640px) {
    padding: 24px 20px;
    border-radius: 20px;
  }
`;

export const TopMetaRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

export const AvailabilityBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 13px;
  border-radius: 999px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  font-size: 12px;
  font-weight: 600;
`;

export const PulseDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  animation: ${pulse} 2s infinite;
`;

export const LocationTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: ${({ theme }) => theme.chipBg};
  color: ${({ theme }) => theme.text_secondary};
  font-size: 12px;
  font-weight: 500;
`;

export const IdentityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Avatar = styled.img`
  width: 64px;
  height: 64px;
  border-radius: 18px;
  object-fit: cover;
  border: 2px solid ${({ theme }) => theme.border};
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
`;

export const IdentityText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const NameHeading = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

export const RolePill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
`;

export const HeroTitle = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -1px;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;

  span.highlight {
    background: linear-gradient(120deg, ${({ theme }) => theme.primary} 0%, #E07A57 55%, #D97706 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 1100px) {
    font-size: 34px;
  }
  @media (max-width: 640px) {
    font-size: 28px;
    letter-spacing: -0.6px;
  }
`;

export const HeroSummary = styled.p`
  font-size: 15px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  max-width: 620px;
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

export const PrimaryCTA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.primary};
  color: #FFFFFF;
  padding: 12px 20px;
  border-radius: 13px;
  font-weight: 600;
  font-size: 14.5px;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 8px 20px ${({ theme }) => theme.primarySoft};

  &:hover {
    background: ${({ theme }) => theme.primaryHover};
    transform: translateY(-2px);
  }
`;

export const SecondaryCTA = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.chipBg};
  color: ${({ theme }) => theme.text_primary};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 12px 16px;
  border-radius: 13px;
  font-weight: 600;
  font-size: 13.5px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

export const QuickLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

export const QuickLinkPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 10px;
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text_secondary};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.borderHover};
    background: ${({ theme }) => theme.primarySoft};
  }
`;

export const HeroRightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
`;

export const MetricCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

export const MetricValue = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.15;

  span {
    color: ${({ theme }) => theme.primary};
  }
`;

export const MetricLabel = styled.div`
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.35;
`;

export const FocusCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
`;

export const TabBar = styled.div`
  display: flex;
  gap: 4px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 4px;
  border-radius: 12px;
`;

export const TabBtn = styled.button`
  flex: 1;
  border: none;
  border-radius: 9px;
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${({ $active, theme }) => ($active ? theme.card : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.primary : theme.text_secondary)};
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadow : 'none')};
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }
`;

export const FocusList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

export const FocusItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 13px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
`;

export const FocusLeft = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  min-width: 0;
`;

export const FocusIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
`;

export const FocusText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const FocusTitle = styled.div`
  font-size: 13.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

export const FocusSub = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.4;
`;

export const MiniActionBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: 8px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #FFFFFF;
  }
`;

export const CopyCodeBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;
