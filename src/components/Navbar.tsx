import { useState } from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { Button } from "./Button";

const links = [
  { to: "/", label: "Home" },
  { to: "/personal", label: "Personal" },
  { to: "/business", label: "Business" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <Bar>
      <div className="container inner">
        <Logo to="/" onClick={() => setOpen(false)}>
          <LogoMark>
            <img src="/images/logo.png" alt="Nedbank" className="brand" />
          </LogoMark>
        </Logo>

        <Links $open={open}>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} onClick={() => setOpen(false)} end={l.to === "/"}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="mobile-cta">
            <Button $variant="primary">Log in</Button>
          </li>
        </Links>

        <Actions>
          <img src="/images/Flag%20of%20Zimbabwe.jpeg" alt="Zimbabwe flag" className="flag" />
          <Button $variant="primary">Log in</Button>
        </Actions>

        <Burger onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          <span />
          <span />
        </Burger>
      </div>
    </Bar>
  );
}

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.paperDim};
  box-shadow: 0 14px 38px rgba(0, 0, 0, 0.06);

  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 72px;
  }
`;

const Logo = styled(NavLink)`
  display: flex;
  align-items: center;
  text-decoration: none;
`;

/* REMOVED: background color, sizing restrictions, and borders from the container */
const LogoMark = styled.span`
  display: block;

  img.brand {
    height: 64px;
    width: auto;
    display: block;
    vertical-align: middle;
  }
`;

const Links = styled.ul<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 2.5rem;
  list-style: none;
  padding: 0;
  margin: 0;

  a {
    font-size: 0.95rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.slate};
    padding-bottom: 4px;
    border-bottom: 2px solid transparent;
    text-decoration: none;
    transition: color 0.2s ease, border-color 0.2s ease;

    &.active, &:hover {
      color: ${({ theme }) => theme.colors.ink};
      border-color: ${({ theme }) => theme.colors.greenBright};
    }
  }

  .mobile-cta { display: none; }

  @media (max-width: 860px) {
    position: fixed;
    inset: 72px 0 0 0;
    background: ${({ theme }) => theme.colors.paper};
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem 1.5rem;
    gap: 1.5rem;
    transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
    transition: transform 0.25s ease;

    a { font-size: 1.1rem; }
    .mobile-cta { display: block; margin-top: 1rem; }
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  img.flag {
    height: 32px;
    width: auto;
    display: inline-block;
    box-shadow: 0 1px 2px rgba(0,0,0,0.12);
    margin-right: 0.5rem;
  }

  @media (max-width: 860px) { display: none; }
`;

const Burger = styled.button`
  display: none;
  background: none;
  border: none;
  flex-direction: column;
  gap: 5px;
  padding: 0.5rem;
  cursor: pointer;

  span {
    width: 22px;
    height: 2px;
    background: ${({ theme }) => theme.colors.ink};
  }

  @media (max-width: 860px) { display: flex; }
`;