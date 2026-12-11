import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
import { Snackbar, Alert } from '@mui/material';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from 'react-icons/fi';
import { Bio } from '../../data/constants';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 56px 28px 32px;

  @media (max-width: 640px) {
    padding: 40px 18px 24px;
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
  max-width: 640px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const SplitGrid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 24px;
  align-items: stretch;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  background-color: ${({ theme }) => theme.card};
  padding: 32px;
  border-radius: 24px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 640px) {
    padding: 24px;
  }
`;

const InfoHeading = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 8px 0;
`;

const InfoSub = styled.p`
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
  margin: 0;
`;

const ChannelList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ChannelItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
`;

const ChannelLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

const ChannelIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${({ theme }) => theme.primarySoft};
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
`;

const ChannelMeta = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const ChannelLabel = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: ${({ theme }) => theme.text_muted};
  text-transform: uppercase;
`;

const ChannelValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const CopyBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 9px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const SocialRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SocialBtn = styled.a`
  flex: 1;
  min-width: 140px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 12px;
  background: ${({ theme }) => theme.chipBg};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primarySoft};
    border-color: ${({ theme }) => theme.borderHover};
    color: ${({ theme }) => theme.primary};
  }
`;

const ContactForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  padding: 32px;
  border-radius: 24px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  gap: 16px;

  @media (max-width: 640px) {
    padding: 24px;
  }
`;

const ContactTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 22px;
  margin: 0 0 4px 0;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const ContactInput = styled.input`
  width: 100%;
  background-color: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  outline: none;
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 13px 15px;
  transition: all 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.text_muted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primarySoft};
  }
`;

const ContactInputMessage = styled.textarea`
  width: 100%;
  background-color: ${({ theme }) => theme.card_light};
  border: 1px solid ${({ theme }) => theme.border};
  outline: none;
  font-size: 14.5px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 13px 15px;
  transition: all 0.2s ease;
  resize: vertical;
  min-height: 120px;

  &::placeholder {
    color: ${({ theme }) => theme.text_muted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primarySoft};
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: ${({ theme }) => theme.primary};
  padding: 14px 18px;
  margin-top: 4px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  color: #FFFFFF;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 8px 20px ${({ theme }) => theme.primarySoft};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.primaryHover};
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Contact = () => {
  const [toast, setToast] = useState({ open: false, severity: 'success', text: '' });
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const form = useRef();

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(Bio.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs
      .sendForm('service_h4ictot', 'template_pxgd1q9', form.current, '47HDf5LFruCh5oSzZ')
      .then(
        () => {
          setToast({
            open: true,
            severity: 'success',
            text: 'Message sent! I will get back to you shortly.',
          });
          form.current.reset();
          setSending(false);
        },
        () => {
          setToast({
            open: true,
            severity: 'error',
            text: `Could not send automatically — please email me directly at ${Bio.email}`,
          });
          setSending(false);
        }
      );
  };

  return (
    <Container id="contact">
      <Wrapper>
        <SectionHeader>
          <Eyebrow>03 / Let&apos;s Connect</Eyebrow>
          <Title>Get In Touch</Title>
          <Desc>
            Hiring for a Full Stack, Frontend (Next.js/React), Mobile, or AI Workflow Engineer role? Let&apos;s talk.
          </Desc>
        </SectionHeader>

        <SplitGrid>
          <InfoCard>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <InfoHeading>Direct Recruiter Contact</InfoHeading>
                <InfoSub>
                  Available for full-time engineering roles, technical interviews, and product engineering discussions.
                </InfoSub>
              </div>

              <ChannelList>
                <ChannelItem>
                  <ChannelLeft>
                    <ChannelIcon>
                      <FiMail />
                    </ChannelIcon>
                    <ChannelMeta>
                      <ChannelLabel>Email</ChannelLabel>
                      <ChannelValue>{Bio.email}</ChannelValue>
                    </ChannelMeta>
                  </ChannelLeft>
                  <CopyBtn type="button" onClick={handleCopyEmail}>
                    {copiedEmail ? <FiCheck /> : <FiCopy />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </CopyBtn>
                </ChannelItem>

                <ChannelItem>
                  <ChannelLeft>
                    <ChannelIcon>
                      <FiPhone />
                    </ChannelIcon>
                    <ChannelMeta>
                      <ChannelLabel>Phone</ChannelLabel>
                      <ChannelValue>{Bio.phone}</ChannelValue>
                    </ChannelMeta>
                  </ChannelLeft>
                </ChannelItem>

                <ChannelItem>
                  <ChannelLeft>
                    <ChannelIcon>
                      <FiMapPin />
                    </ChannelIcon>
                    <ChannelMeta>
                      <ChannelLabel>Location</ChannelLabel>
                      <ChannelValue>{Bio.location} · Remote / Relocate</ChannelValue>
                    </ChannelMeta>
                  </ChannelLeft>
                </ChannelItem>
              </ChannelList>
            </div>

            <SocialRow>
              <SocialBtn href={Bio.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin /> LinkedIn <FiArrowUpRight size={14} />
              </SocialBtn>
              <SocialBtn href={Bio.github} target="_blank" rel="noreferrer">
                <FiGithub /> GitHub <FiArrowUpRight size={14} />
              </SocialBtn>
            </SocialRow>
          </InfoCard>

          <ContactForm ref={form} onSubmit={handleSubmit}>
            <ContactTitle>Send a Message</ContactTitle>
            <InputRow>
              <FieldGroup>
                <FieldLabel htmlFor="from_name">Your Name</FieldLabel>
                <ContactInput
                  id="from_name"
                  placeholder="Jane Doe"
                  name="from_name"
                  required
                />
              </FieldGroup>
              <FieldGroup>
                <FieldLabel htmlFor="from_email">Your Email</FieldLabel>
                <ContactInput
                  id="from_email"
                  type="email"
                  placeholder="recruiter@company.com"
                  name="from_email"
                  required
                />
              </FieldGroup>
            </InputRow>

            <FieldGroup>
              <FieldLabel htmlFor="subject">Subject</FieldLabel>
              <ContactInput
                id="subject"
                placeholder="Frontend / Full-Stack Role Opportunity"
                name="subject"
                required
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="message">Message</FieldLabel>
              <ContactInputMessage
                id="message"
                placeholder="Share role details, team context, or interview availability..."
                rows="4"
                name="message"
                required
              />
            </FieldGroup>

            <SubmitButton type="submit" disabled={sending}>
              <FiSend size={15} />
              {sending ? 'Sending Message...' : 'Send Message'}
            </SubmitButton>
          </ContactForm>
        </SplitGrid>

        <Snackbar
          open={toast.open}
          autoHideDuration={5000}
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        >
          <Alert
            onClose={() => setToast((prev) => ({ ...prev, open: false }))}
            severity={toast.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {toast.text}
          </Alert>
        </Snackbar>
      </Wrapper>
    </Container>
  );
};

export default Contact;
