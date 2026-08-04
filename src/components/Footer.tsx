import styled from "styled-components";
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Banking",
    links: ["Personal banking", "Business banking", "Cards", "Loans"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Newsroom", "Sustainability"],
  },
  {
    title: "Support",
    links: [
      "Contact us",
      "Branch locator",
      "Security centre",
      "Fraud reporting",
    ],
  },
];

export function Footer() {
  return (
    <Wrap>
      <div className="container grid">
        <div className="brand">
          {/* Replace with your white logo if available */}
          <img src="/images/logo.png" alt="Nedbank" />

          <p className="tagline">
            Banking built for how Zimbabwe actually moves money, work, and
            everything in between.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>

            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <Link to="/">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container bottom">
        <p>
          Recreated for educational purposes as part of a coursework
          assignment. Not affiliated with Nedbank.
        </p>

        <p>© {new Date().getFullYear()} Nedbank Clone Project</p>
      </div>
    </Wrap>
  );
}

const Wrap = styled.footer`
  background: #1b1f23;
  color: #ffffff;
  padding: 4rem 0 1.5rem;
  margin-top: 6rem;

  .grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 2.5rem;

    @media (max-width: 720px) {
      grid-template-columns: 1fr 1fr;
    }

    @media (max-width: 540px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }

  .brand img {
    height: 100px;
    width: auto;
    display: block;
    margin-bottom: 1.2rem;
  }

  .tagline {
    color: #c8d0d9;
    max-width: 30ch;
    font-size: 0.95rem;
    line-height: 1.7;
  }

  h4 {
    font-family: ${({ theme }) => theme.font.body};
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #00a651;
    margin-bottom: 1rem;
    font-weight: 700;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  ul li {
    margin: 0;
    padding: 0;
  }

  ul a {
    color: #e8e8e8;
    font-size: 0.95rem;
    transition: color 0.25s ease;
  }

  ul a:hover {
    color: #00a651;
  }

  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 3rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 0.82rem;
    color: #9fa6ad;
  }
`;