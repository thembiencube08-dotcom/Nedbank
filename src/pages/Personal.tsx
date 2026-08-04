import type { ReactElement } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Section, SectionHead } from "../components/Section";

type AccountIconName = "wallet" | "growth" | "cap";

const accounts: Array<{ name: string; fee: string; icon: AccountIconName; features: string[] }> = [
  {
    name: "Everyday Account",
    fee: "R0/mo",
    icon: "wallet",
    features: [
      "Free instant transfers",
      "Virtual card in seconds",
      "Spending insights",
    ],
  },
  {
    name: "Growth Savings",
    fee: "R0/mo",
    icon: "growth",
    features: [
      "6.8% variable interest",
      "No minimum balance",
      "Round-up saving",
    ],
  },
  {
    name: "Student Account",
    fee: "R0/mo",
    icon: "cap",
    features: [
      "No card fees",
      "Free international transfer, 1x/mo",
      "Budget coaching",
    ],
  },
];

const faqs = [
  {
    q: "How long does it take to open an account?",
    a: "Most applications are approved within a few minutes once your ID and proof of address are verified.",
  },
  {
    q: "Do I need to visit a branch?",
    a: "No — the entire process, from application to card activation, happens in the app.",
  },
  {
    q: "Can I switch account types later?",
    a: "Yes, you can upgrade or add products from your dashboard without closing your existing account.",
  },
];

function AccountIcon({ name }: { name: AccountIconName }) {
  const paths: Record<AccountIconName, ReactElement> = {
    wallet: (
      <path d="M3 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1h-3a3 3 0 0 0 0 6h3v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm14 3h-3a1 1 0 1 0 0 2h3v-2Z" />
    ),
    growth: (
      <path
        d="M4 17 9 11l3.5 3L20 6M14 6h6v6"
        strokeWidth="1.6"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    cap: (
      <path d="M12 4 2 9l10 5 8-4v6h1.5V9L12 4Zm-6 8.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.8l-6 3-6-3Z" />
    ),
  };

  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Personal() {
  return (
    <>
      <Hero>
        <div className="container hero-inner">
          <div className="copy">
            <h1>Everyday accounts that pay attention.</h1>
            <div className="cta-row">
              <Button $variant="primary" as={Link} to="/contact">
                Talk to us
              </Button>
            </div>
          </div>
        </div>
      </Hero>

      <Section>
        <div className="container">
          <SectionHead>
            <p className="eyebrow">Choose your account</p>
            <h2>Three ways to bank, none of them slow.</h2>
          </SectionHead>

          <Grid>
            {accounts.map((a) => (
              <Card key={a.name}>
                <Badge>
                  <AccountIcon name={a.icon} />
                </Badge>

                <h3>{a.name}</h3>
                <p className="fee">{a.fee}</p>

                <ul>
                  {a.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <WhiteButton>Open account</WhiteButton>
              </Card>
            ))}
          </Grid>
        </div>
      </Section>

      <Section $bg="#EFEBE0">
        <div className="container faq-inner">
          <SectionHead>
            <p className="eyebrow">Common questions</p>
            <h2>Before you apply</h2>
          </SectionHead>

          <FaqList>
            {faqs.map((f) => (
              <li key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </li>
            ))}
          </FaqList>
        </div>
      </Section>

      <Banner>
        <div className="container">
          <div className="card">
            <div className="panel">
              <h2>Your first account can be open by tonight</h2>

              <CTAButton as={Link} to="/contact">Get started</CTAButton>
            </div>
            <div className="media">
              <img
                src="https://images.pexels.com/photos/5717641/pexels-photo-5717641.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Customer opening a Nedbank account on their phone"
              />
            </div>
          </div>
        </div>
      </Banner>
    </>
  );
}

const Hero = styled.section`
  position: relative;
  height: 100vh;
  box-sizing: border-box;
  background: url("/images/toss.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: ${({ theme }) => theme.colors.paper};
  display: flex;
  align-items: flex-start;
  padding: 5.5rem 0 3rem;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to right,
      rgba(3, 50, 36, 0.8) 0%,
      rgba(3, 50, 36, 0.5) 40%,
      rgba(3, 50, 36, 0.1) 75%
    );
    z-index: 0;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    display: flex;
    align-items: flex-start;
    padding-top: 2rem;
  }

  .copy {
    max-width: 34rem;
  }

  h1 {
    font-size: clamp(2.2rem, 4.2vw, 3.4rem);
    max-width: 32rem;
    margin-bottom: 1.4rem;
    line-height: 1.05;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.paper};
  }

  .cta-row {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;

    button,
    a {
      color: ${({ theme }) => theme.colors.white};
      border-color: rgba(255,255,255,0.7);
      padding: 0.95rem 1.8rem;
      font-size: 1rem;
    }
  }

  @media (max-width: 900px) {
    align-items: center;
    padding: 4.5rem 0 3rem;

    &::after {
      background: linear-gradient(
        to bottom,
        rgba(3, 50, 36, 0.35) 0%,
        rgba(3, 50, 36, 0.8) 55%,
        rgba(3, 50, 36, 0.9) 100%
      );
    }

    .hero-inner {
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .copy {
      max-width: 100%;
      padding: 0 1.5rem;
    }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  padding-top: 2.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Badge = styled.div`
  position: relative;
  top: -2.75rem;
  margin-bottom: -1.75rem;
  width: 4.5rem;
  height: 5rem;
  clip-path: polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%);
  background: ${({ theme }) => theme.colors.paper};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.greenDeep};
  align-self: flex-start;
`;

const Card = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.greenDeep};
  border: 1px solid ${({ theme }) => theme.colors.paperDim};
  border-radius: ${({ theme }) => theme.radius};
  padding: 0 2rem 2rem;
  padding-top: 3rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);
  }

  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.4rem;
    color: ${({ theme }) => theme.colors.paper};
  }

  .fee {
    font-family: ${({ theme }) => theme.font.mono};
    color: ${({ theme }) => theme.colors.greenBright};
    margin-bottom: 1.4rem;
  }

  ul {
    margin-bottom: 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  li {
    font-size: 0.92rem;
    color: rgba(255, 255, 255, 0.8);
    padding-left: 1.1rem;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.5em;
      width: 6px;
      height: 6px;
      background: ${({ theme }) => theme.colors.paper};
    }
  }

  button {
    margin-top: auto;
  }
`;

const WhiteButton = styled.button`
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.greenDeep};
  border: none;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.85rem 1.6rem;
  border-radius: ${({ theme }) => theme.radius};
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;

const FaqList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  max-width: 720px;

  h3 {
    font-size: 1.05rem;
    margin-bottom: 0.4rem;
  }

  p {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 0.95rem;
  }
`;

const Banner = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: 0;

  .container {
    max-width: 100%;
    padding: 0;
  }

  .card {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    align-items: stretch;
    background: ${({ theme }) => theme.colors.white};
    border-top: 1px solid ${({ theme }) => theme.colors.paperDim};
    border-bottom: 1px solid ${({ theme }) => theme.colors.paperDim};
    overflow: hidden;

    height: 70vh;
    min-height: 550px;
  }

  .panel {
    padding: 2.5rem 4rem 4rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 1.5rem;
  }

  .panel h2 {
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700;
    line-height: 1.1;
    color: ${({ theme }) => theme.colors.ink};
    max-width: 18ch;
    margin-top: 0;
  }

  .panel .description {
    font-size: 1.1rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.slate};
    max-width: 40ch;
  }

  .media {
    position: relative;
    height: 100%;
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
      height: auto;
      min-height: 0;
    }

    .panel {
      padding: 3rem 1.5rem;
    }

    .media {
      height: 35vh;
    }
  }
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  background: ${({ theme }) => theme.colors.greenDeep};
  color: ${({ theme }) => theme.colors.paper};
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  padding: 1rem 2.25rem;
  border-radius: 999px;
  margin-top: 0.6rem;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }
`;