import styled from "styled-components";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Section, SectionHead } from "../components/Section";

const tiers = [
  {
    name: "Sole Trader",
    price: "R99/mo",
    detail: "For freelancers and one-person operations getting started.",
    features: ["Free invoicing tool", "1 free card", "Same-day EFT"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 19V7a2 2 0 0 1 2-2h6l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      </svg>
    ),
  },
  {
    name: "Growing Business",
    price: "R349/mo",
    detail: "For teams of 2–20 who need more hands on the account.",
    features: ["3 team cards included", "Payroll integration", "Priority support line"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="9" cy="7" r="3" />
        <path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1" />
        <path d="M17 4a3 3 0 0 1 0 6" />
        <path d="M23 21v-1a6 6 0 0 0-4.5-5.8" />
      </svg>
    ),
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    detail: "For larger operations with dedicated relationship needs.",
    features: ["Dedicated account manager", "Custom API access", "Multi-currency accounts"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 21V9l9-6 9 6v12" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
];

const industries = [
  {
    name: "Retail & trade",
    image:
      "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "big",
  },
  {
    name: "Agriculture",
    image:
      "https://images.pexels.com/photos/2382665/pexels-photo-2382665.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "small",
  },
  {
    name: "Transport & logistics",
    image:
      "https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "small",
  },
  {
    name: "Professional services",
    image:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "small",
  },
  {
    name: "Manufacturing",
    image:
      "https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "small",
  },
  {
    name: "Hospitality",
    image:
      "https://images.pexels.com/photos/1058277/pexels-photo-1058277.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "half",
  },
  {
    name: "Hospitality",
    image:
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800",
    size: "half",
  },
];

export function Business() {
  return (
    <>
      <Hero>
        <div className="container hero-inner">
          <div>
            
            <h1>Business accounts sized to where you actually are.</h1>
            
            <div className="cta-row">
              <Button as={Link} to="/contact">Talk to a banker</Button>
            </div>
          </div>
        </div>
      </Hero>

      <Section>
        <div className="container">
          <SectionHead>
            <p className="eyebrow">Pricing tiers</p>
            <h2>Pay for what your business needs today.</h2>
          </SectionHead>

          <Grid>
            {tiers.map((t) => (
              <Card key={t.name} $highlight={t.highlight}>
                {t.highlight && <Badge>Most popular</Badge>}
                <IconCircle>{t.icon}</IconCircle>
                <h3>{t.name}</h3>
                <p className="price">{t.price}</p>
                <p className="detail">{t.detail}</p>
                <ul>
                  {t.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Button $variant={t.highlight ? "primary" : "ghost"}>
                  Choose {t.name}
                </Button>
              </Card>
            ))}
          </Grid>
        </div>
      </Section>

      <Section $bg="#EFEBE0">
        <div className="container">
          <SectionHead>
            <p className="eyebrow">Who we work with</p>
            <h2>Built alongside businesses like yours.</h2>
          </SectionHead>

          <ShowcaseGrid>
            {industries.map((i, idx) => (
              <Tile key={`${i.name}-${idx}`} $size={i.size} style={{ backgroundImage: `url(${i.image})` }}>
                <span>{i.name}</span>
              </Tile>
            ))}
          </ShowcaseGrid>
        </div>
      </Section>
    </>
  );
}

const Hero = styled.section`
  min-height: 100svh;
  position: relative;
  background: url("https://images.pexels.com/photos/4350040/pexels-photo-4350040.jpeg");
  background-size: cover;
  background-position: center;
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
    align-items: flex-start;
    padding-top: 2rem;
  }

  .eyebrow {
    display: inline-block;
    color: #0F6342;
    background: rgba(15, 99, 66, 0.12);
    border: 1px solid rgba(15, 99, 66, 0.35);
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-size: 0.8rem;
    letter-spacing: 0.02em;
    margin-bottom: 1.2rem;
  }

  h1 {
    font-size: clamp(2.2rem, 4.2vw, 3.4rem);
    max-width: 20ch;
    margin-bottom: 1.4rem;
    line-height: 1.05;
    color: #ffffff;
  }

  .lede {
    max-width: 46ch;
    color: #ffffff;
    margin-bottom: 2rem;
    font-size: 1.05rem;
  }

  .cta-row {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;

    button,
    a {
      font-size: 1rem;
      padding: 1rem 1.75rem;
      color: #ffffff;
    }
  }

  @media (max-width: 720px) {
    padding: 4.5rem 0 2.5rem;

    .hero-inner {
      min-height: auto;
      padding-top: 1.25rem;
    }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Badge = styled.span`
  position: absolute;
  top: -0.75rem;
  left: 1.5rem;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.greenDeep};
  font-size: 0.72rem;
  font-family: ${({ theme }) => theme.font.mono};
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
`;

const IconCircle = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.greenDeep};
  margin-bottom: 1.4rem;

  svg { width: 22px; height: 22px; }
`;

const Card = styled.div<{ $highlight?: boolean }>`
  position: relative;
  background: ${({ theme }) => theme.colors.greenDeep};
  border: 1px solid ${({ theme }) => theme.colors.greenDeep};
  border-radius: 20px;
  padding: 2.2rem 2rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  ${({ $highlight }) =>
    $highlight &&
    `box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.25);`}

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
  }

  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.3rem;
    color: ${({ theme }) => theme.colors.white};
  }

  .price {
    font-family: ${({ theme }) => theme.font.mono};
    color: ${({ theme }) => theme.colors.white};
    margin-bottom: 0.8rem;
    opacity: 0.9;
  }

  .detail {
    color: ${({ theme }) => theme.colors.paper};
    font-size: 0.92rem;
    margin-bottom: 1.4rem;
    opacity: 0.85;
  }

  ul {
    margin-bottom: 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  li {
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.paper};
    padding-left: 1.2rem;
    position: relative;
    opacity: 0.9;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.5em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${({ theme }) => theme.colors.white};
    }
  }

  button {
    margin-top: auto;
    background: ${({ theme }) => theme.colors.white} !important;
    color: ${({ theme }) => theme.colors.greenDeep} !important;
    border: 1px solid ${({ theme }) => theme.colors.white} !important;

    &:hover {
      background: ${({ theme }) => theme.colors.paper} !important;
    }
  }
`;

const ShowcaseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 0.4rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 160px;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    grid-auto-rows: 200px;
  }
`;

const Tile = styled.div<{ $size?: string }>`
  position: relative;
  border-radius: 14px;
  background-size: cover;
  background-position: center;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s ease;

  ${({ $size }) =>
    $size === "big" &&
    `
      grid-column: span 2;
      grid-row: span 2;
    `}

  ${({ $size }) =>
    $size === "half" &&
    `
      grid-column: span 2;
      grid-row: span 1;
    `}

  ${({ $size }) =>
    $size === "small" &&
    `
      grid-column: span 1;
      grid-row: span 1;
    `}

  @media (max-width: 900px) {
    grid-column: span 1 !important;
    grid-row: span 1 !important;
  }

  @media (max-width: 560px) {
    grid-column: span 1 !important;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.55) 100%);
  }

  span {
    position: absolute;
    left: 1.1rem;
    bottom: 1rem;
    z-index: 1;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.98rem;
    letter-spacing: 0.01em;
  }

  &:hover {
    transform: translateY(-3px);
  }
`;

;