import styled from "styled-components";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { SectionHead } from "../components/Section";

const steps = [
  { title: "Open in minutes", detail: "Verify your ID and proof of address from your phone. No branch visit required." },
  { title: "Fund your account", detail: "Move money in from any bank, mobile wallet, or cash deposit point." },
  { title: "Bank on your terms", detail: "Track, save, and move money through the app, USSD, or a human at a branch." },
];

const channels = [
  {
    title: "Banking that suits you",
    cta: "Open an account",
    image: "https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Customer checking their account balance on a phone",
  },
  {
    title: "Nedbank App",
    cta: "Do all your banking at the click of a button",
    image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Person checking the Nedbank app on their phone",
  },
  {
    title: "WhatsApp Banking",
    cta: "Chat your way through everyday payments",
    image: "https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Person messaging on their phone",
  },
  {
    title: "USSD Banking",
    cta: "Bank without data, anytime, anywhere",
    image: "https://images.pexels.com/photos/4386374/pexels-photo-4386374.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Person dialling a USSD banking code on a basic phone",
  },
];

const stats = [
  { num: "500K+", label: "customers banked" },
  { num: "120+", label: "branches & agents nationwide" },
  { num: "24/7", label: "app & USSD access" },
  { num: "4.7★", label: "average app store rating" },
];

export function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero>
        <div className="container hero-inner">
          <div className="copy">
            <h1>
              Banking that meets your needs
            </h1>
            <Button as={Link} to="/personal" $variant="primary">Choose Nedbank</Button>
          </div>
        </div>
      </Hero>

      {/* 2. Stats / trust bar */}
      <StatsBar>
        <div className="container stats-inner">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="num">{s.num}</span>
              <span className="label">{s.label}</span>
            </div>
          ))}
        </div>
      </StatsBar>

      {/* 2.5 App Promo — clean split panel with heading, NMB "Banking for Me" inspired */}
      <AppPromo>
        <div className="container">
          <div className="promo-head">
            <h2>Banking for You</h2>
            <span className="underline" aria-hidden="true" />
          </div>

          <div className="grid">
            {channels.map((c) => (
              <div className="pane" key={c.title}>
                <img src={c.image} alt={c.alt} />
                <div className="pane-copy">
                  <h3>{c.title}</h3>
                  <span className="tag">{c.cta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppPromo>

      

      {/* 4. Process */}
      <ProcessSection>
        <div className="container">
          <SectionHead>
            <p className="eyebrow">Getting started</p>
            <h2>From application to first transfer, in one sitting.</h2>
          </SectionHead>

          <ProcessTrack>
            <span className="track-line" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="node">{String(i + 1).padStart(2, "0")}</span>
                <div className="body">
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ProcessTrack>
        </div>
      </ProcessSection>

      {/* 5. Testimonial — split promo card, Standard Bank style */}
      <TestimonialSection>
        <div className="container">
          <div className="card">
            <div className="panel">
              <h2>Real businesses, real results</h2>
              <p className="description">
                Switching my business account to Nedbank took less than a day. Payroll now
                runs itself, and I finally have one dashboard for everything.
              </p>
              <p className="attribution"> Tendai M., small business owner, Harare</p>
              <CTALink to="/business">Read customer stories</CTALink>
            </div>
            <div className="media">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Colleagues collaborating over financial documents and a laptop"
              />
            </div>
          </div>
        </div>
      </TestimonialSection>

      {/* 6. Closing CTA — Standard Bank inspired: full-bleed photo, gradient overlay, bold left-aligned copy, line-art accents */}
      <ClosingCTA>
        <img
          src="https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          aria-hidden="true"
          className="bg-image"
        />
        <span className="deco square-a" aria-hidden="true" />
        <span className="deco square-b" aria-hidden="true" />
        <div className="container closing-inner">

          <h2>Banking smart that keeps up with you.</h2>
          <p className="lede">Open an account online today no paperwork to drop off, no queue to join.</p>
          <div className="cta-row">
            <Button as={Link} to="/personal" $variant="primary">Open an account</Button>
          </div>
        </div>
      </ClosingCTA>
    </>
  );
}

/* ---------- Hero (full-bleed image, bottom-left text block) ---------- */
const Hero = styled.section`
  position: relative;
  background-image: url('/images/tess.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: ${({ theme }) => theme.colors.greenDeep};
  color: ${({ theme }) => theme.colors.paper};
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  padding: 5rem 0 4.5rem;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to right,
      rgba(3, 50, 36, 0.55) 0%,
      rgba(3, 50, 36, 0.25) 45%,
      rgba(3, 50, 36, 0) 70%
    );
    z-index: 0;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    margin-bottom: 0;
  }

  .copy {
    max-width: 36rem;
  }

  .cta-row {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;

    button,
    a {
      color: ${({ theme }) => theme.colors.white};
      border-color: rgba(255, 255, 255, 0.7);
    }
  }

  h1 {
    font-size: clamp(2.35rem, 4.7vw, 3.8rem);
    line-height: 1.03;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.paper};
    margin-bottom: 1.75rem;

    em {
      font-style: italic;
    }
  }

  @media (max-width: 900px) {
    min-height: 78svh;
    padding: 4.5rem 0 3.5rem;
    align-items: flex-end;

    .copy {
      max-width: 100%;
    }
  }

  @media (max-width: 640px) {
    padding: 4rem 0 3rem;

    h1 {
      margin-bottom: 1.4rem;
    }
  }
`;

/* ---------- App Promo (heading + clean 2-panel split, sits between StatsBar and Products) ---------- */
const AppPromo = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: 4.5rem 0;

  .promo-head {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .promo-head h2 {
    font-size: clamp(2rem, 4vw, 2.75rem);
    font-weight: 800;
    color: ${({ theme }) => theme.colors.greenDeep};
    margin-bottom: 0.9rem;
  }

  .promo-head .underline {
    display: inline-block;
    width: 4rem;
    height: 3px;
    background: ${({ theme }) => theme.colors.greenDeep};
    opacity: 0.55;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    row-gap: 0;
    column-gap: 0;
    border-radius: 16px;
    overflow: hidden;
  }

  .pane {
    position: relative;
    min-height: 22rem;
    display: flex;
    align-items: flex-end;
    overflow: hidden;
    cursor: pointer;
  }

  .pane img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
    transition: transform 0.3s ease;
  }

  .pane::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(3, 50, 36, 0.6) 0%,
      rgba(3, 50, 36, 0.08) 55%,
      rgba(3, 50, 36, 0) 75%
    );
    z-index: 1;
  }

  .pane-copy {
    position: relative;
    z-index: 2;
    padding: 2rem 2.25rem;
    width: 100%;
  }

  .pane-copy h3 {
    font-size: 1.75rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.paper};
    margin-bottom: 0.5rem;
    line-height: 1.15;
  }

  .pane-copy .tag {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.colors.paper};
    opacity: 0.9;
  }

  .pane:hover img {
    transform: scale(1.03);
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }

    .pane {
      min-height: 18rem;
    }
  }
`;

/* ---------- Stats bar ---------- */
const StatsBar = styled.section`
  background: ${({ theme }) => theme.colors.greenDeep};
  padding: 2.5rem 0;

  .stats-inner {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    text-align: center;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .num {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 1.85rem;
    color: ${({ theme }) => theme.colors.paper};
  }

  .label {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.paperDim};
  }

  @media (max-width: 700px) {
    .stats-inner {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;

/* ---------- Process Section ---------- */
const ProcessSection = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: 5rem 0;
`;

const ProcessTrack = styled.ul`
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 2.5rem;
  padding: 0;

  .track-line {
    position: absolute;
    top: 1.1rem;
    left: 0;
    right: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.paperDim};
    z-index: 0;

    @media (max-width: 900px) {
      display: none;
    }
  }

  li {
    position: relative;
    z-index: 1;
  }

  .node {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.greenDeep};
    color: ${({ theme }) => theme.colors.paper};
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }

  .body h3 {
    font-size: 1.05rem;
    margin-bottom: 0.5rem;
  }

  .body p {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.slate};
    line-height: 1.5;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

/* ---------- Testimonial: split promo card (Standard Bank style) ---------- */
const TestimonialSection = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: 4rem 0;

  .card {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    border-radius: 20px;
    overflow: hidden;
    min-height: 26rem;
  }

  .panel {
    background: ${({ theme }) => theme.colors.greenDeep};
    color: ${({ theme }) => theme.colors.paper};
    padding: 3.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.1rem;
  }

  .panel h2 {
    font-size: clamp(1.6rem, 2.6vw, 2.1rem);
    font-weight: 700;
    line-height: 1.15;
    max-width: 18ch;
  }

  .panel .description {
    font-size: 1rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.paperDim};
    max-width: 34ch;
  }

  .panel .attribution {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.paperDim};
    margin-top: -0.4rem;
  }

  .media {
    position: relative;
  }

  .media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 900px) {
    .card {
      grid-template-columns: 1fr;
      min-height: 0;
    }

    .panel {
      padding: 2.5rem;
    }

    .media {
      height: 18rem;
    }
  }
`;

const CTALink = styled(Link)`
  display: inline-block;
  width: fit-content;
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.greenDeep};
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-decoration: none;
  padding: 0.95rem 1.85rem;
  border-radius: 4px;
  margin-top: 0.6rem;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }
`;

/* ---------- Closing CTA ---------- */
const ClosingCTA = styled.section`
  position: relative;
  min-height: 38rem;
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.paper};
  overflow: hidden;

  .bg-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to right,
      rgba(3, 50, 36, 0.88) 0%,
      rgba(3, 50, 36, 0.6) 45%,
      rgba(3, 50, 36, 0.15) 75%
    );
    z-index: 0;
  }

  /* Decorative outlined squares, echoing the Standard Bank line-art motif */
  .deco {
    position: absolute;
    border: 1.5px solid rgba(247, 245, 239, 0.55);
    z-index: 1;
    pointer-events: none;
  }

  .square-a {
    width: 9rem;
    height: 9rem;
    top: 18%;
    right: 18%;
    transform: rotate(-6deg);
  }

  .square-b {
    width: 6rem;
    height: 6rem;
    bottom: 20%;
    right: 30%;
    transform: rotate(10deg);
    border-color: rgba(247, 245, 239, 0.35);
  }

  .closing-inner {
    position: relative;
    z-index: 2;
    max-width: 22rem;
    margin-left: 0;
    margin-right: auto;
    padding: 1.5rem 0 4rem 3rem;
    text-align: left;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.paperDim};
    margin-bottom: 0.85rem;
  }

  h2 {
    font-size: clamp(2.5rem, 6vw, 4rem);
    font-weight: 700;
    line-height: 1.05;
    color: ${({ theme }) => theme.colors.paper};
    margin-bottom: 2rem;
    max-width: 11ch;
  }

  .lede {
    font-size: 1.05rem;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.paperDim};
    margin-bottom: 2rem;
    max-width: 28ch;
  }

  .cta-row {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;

    button,
    a {
      color: ${({ theme }) => theme.colors.paper};
      border-color: rgba(247, 245, 239, 0.6);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 0.85rem;
      padding: 1rem 1.75rem;
      border-radius: 4px;
    }
  }

  @media (max-width: 900px) {
    min-height: 0;
    text-align: left;

    &::after {
      background: linear-gradient(
        to bottom,
        rgba(3, 50, 36, 0.4) 0%,
        rgba(3, 50, 36, 0.85) 55%,
        rgba(3, 50, 36, 0.92) 100%
      );
    }

    .deco {
      display: none;
    }

    .closing-inner {
      padding: 3.5rem 0 3.5rem 1.5rem;
    }
  }
`;