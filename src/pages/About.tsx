import styled from "styled-components";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Section, SectionHead } from "../components/Section";

// --- Icons -------------------------------------------------------------
// Pulled out of the data array so `values` stays scannable, and marked
// aria-hidden since they're decorative (the heading text already conveys
// the meaning).

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function AccessIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z" />
    </svg>
  );
}

const values = [
  {
    title: "Transparency",
    detail: "No fee shows up on a statement that wasn't shown to you first.",
    Icon: CompassIcon,
  },
  {
    title: "Access",
    detail: "A full bank account should not require a car, a suit, or a weekday off work.",
    Icon: AccessIcon,
  },
  {
    title: "Resilience",
    detail: "We build for load shedding, patchy signal, and real conditions, not ideal ones.",
    Icon: ShieldIcon,
  },
];

const milestones = [
  { year: "2016", detail: "Founded with a single branch and a mobile-first savings product." },
  { year: "2019", detail: "Crossed 250,000 active accounts across Harare and Bulawayo." },
  { year: "2022", detail: "Launched business banking and same-day SME loan approvals." },
  { year: "2026", detail: "Serving customers across every province, mostly without a queue." },
];

export function About() {
  return (
    <>
      <Hero>
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">About us</p>
            <h1>A bank built by people tired of waiting in line at one.</h1>
            <div className="cta-row">
              <Button as={Link} to="/contact">Talk to a banker</Button>
            </div>
          </div>
        </div>
      </Hero>

      <Section>
        <div className="container">
          <SectionHead>
            <p className="eyebrow">What we hold to</p>
            <h2>Three things that don't change as we grow.</h2>
          </SectionHead>

          <ValueGrid>
            {values.map(({ title, detail, Icon }) => (
              <ValueCard key={title}>
                <IconCircle>
                  <Icon />
                </IconCircle>
                <h3>{title}</h3>
                <p>{detail}</p>
              </ValueCard>
            ))}
          </ValueGrid>
        </div>
      </Section>

      <Section $bg="paper">
        <div className="container">
          <SectionHead>
            <p className="eyebrow">Timeline</p>
            <h2>Where we've been.</h2>
          </SectionHead>

          <TimelineSplit>
            <Timeline>
              {milestones.map((m, i) => (
                <li key={`${m.year}-${i}`}>
                  <span className="dot" />
                  <span className="year">{m.year}</span>
                  <p>{m.detail}</p>
                </li>
              ))}
            </Timeline>

            <TimelineImage
              role="img"
              aria-label="Bank staff assisting a customer in a modern branch"
              style={{
                backgroundImage:
                  "url(https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1000)",
              }}
            />
          </TimelineSplit>
        </div>
      </Section>

      <ClosingCTA
        role="img"
        aria-label="Bank customer smiling during a branch visit"
      >
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Let's talk</p>
            <h2>Ready to bank with people who show up.</h2>
          </div>
          <Button as={Link} to="/contact">Talk to a banker</Button>
        </div>
      </ClosingCTA>
    </>
  );
}

const Hero = styled.section`
  min-height: 100vh;
  position: relative;
  background: url("https://images.pexels.com/photos/3810792/pexels-photo-3810792.jpeg");
  background-size: cover;
  background-position: right;
  background-repeat: no-repeat;
  color: ${({ theme }) => theme.colors.paper};
  padding: 5rem 0 3rem;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.22);
    z-index: 0;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    min-height: calc(100svh - 8rem);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2rem;
    padding-top: 2rem;
  }

  .eyebrow {
    display: inline-block;
    color: ${({ theme }) => theme.colors.greenDeep};
    background: ${({ theme }) => theme.colors.greenDeep}1F;
    border: 1px solid ${({ theme }) => theme.colors.greenDeep}59;
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-size: 0.8rem;
    letter-spacing: 0.02em;
    margin-bottom: 1.2rem;
  }

  h1 {
    font-size: clamp(2.2rem, 4.2vw, 3.4rem);
    max-width: 20ch;
    margin-bottom: 1.6rem;
    line-height: 1.05;
    color: ${({ theme }) => theme.colors.white};
  }

  .cta-row {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;

    button,
    a {
      font-size: 1rem;
      padding: 1rem 1.75rem;
      color: ${({ theme }) => theme.colors.white};
    }
  }

  @media (max-width: 780px) {
    padding: 4.5rem 0 2.75rem;

    .hero-inner {
      flex-direction: column;
      align-items: flex-start;
      min-height: auto;
      padding-top: 1.25rem;
    }
  }
`;

const ValueGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const IconCircle = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.greenDeep};
  margin-bottom: 1.4rem;

  svg { width: 22px; height: 22px; }
`;

const ValueCard = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.paperDim};
  border-radius: 20px;
  padding: 2.4rem 2.1rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.08);
    border-color: ${({ theme }) => theme.colors.greenBright};
  }

  h3 {
    font-size: 1.15rem;
    margin-bottom: 0.6rem;
    color: ${({ theme }) => theme.colors.greenDeep};
  }

  p {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 0.95rem;
    line-height: 1.6;
  }
`;

const TimelineSplit = styled.div`
  display: grid;
  grid-template-columns: 1fr 0.8fr;
  gap: 3rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Timeline = styled.ul`
  display: flex;
  flex-direction: column;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0.5rem;
    bottom: 0.5rem;
    left: 4px;
    width: 1px;
    background: ${({ theme }) => theme.colors.paperDim};
  }

  li {
    position: relative;
    padding: 0 0 2.2rem 2.2rem;

    &:last-child { padding-bottom: 0; }
  }

  .dot {
    position: absolute;
    left: 0;
    top: 0.4rem;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.greenBright};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.greenDeep}1F;
  }

  .year {
    display: block;
    font-family: ${({ theme }) => theme.font.mono};
    color: ${({ theme }) => theme.colors.greenDeep};
    font-weight: 600;
    margin-bottom: 0.4rem;
  }

  p {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 0.95rem;
    line-height: 1.5;
    max-width: 40ch;
  }
`;

const TimelineImage = styled.div`
  border-radius: 20px;
  background-size: cover;
  background-position: center;
  min-height: 420px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.12);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.01);
  }

  @media (max-width: 900px) {
    min-height: 280px;
  }
`;

const ClosingCTA = styled.section`
  position: relative;
  background: url("https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1400");
  background-size: cover;
  background-position: center;
  padding: 6rem 0;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.35) 100%);
  }

  .cta-inner {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .eyebrow {
    display: inline-block;
    color: ${({ theme }) => theme.colors.white};
    background: ${({ theme }) => theme.colors.white}1F;
    border: 1px solid ${({ theme }) => theme.colors.white}47;
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-size: 0.8rem;
    letter-spacing: 0.02em;
    margin-bottom: 1.1rem;
  }

  h2 {
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(1.8rem, 3.2vw, 2.5rem);
    max-width: 22ch;
    line-height: 1.15;
  }

  button, a {
    font-size: 1rem;
    padding: 1rem 1.9rem;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 640px) {
    .cta-inner { flex-direction: column; align-items: flex-start; }
  }
`;