import styled from "styled-components";

export const Button = styled.button<{ $variant?: "primary" | "ghost" | "light" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0.9rem 1.6rem;
  font-family: ${({ theme }) => theme.font.body};
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius};
  transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;

  ${({ theme, $variant }) => {
    switch ($variant) {
      case "light":
        return `
          background: ${theme.colors.white};
          color: ${theme.colors.greenDeep};
          &:hover { background: ${theme.colors.paper}; }
        `;
      case "ghost":
        return `
          background: transparent;
          color: ${theme.colors.ink};
          border-color: ${theme.colors.ink};
          &:hover { border-color: ${theme.colors.greenDeep}; color: ${theme.colors.greenDeep}; }
        `;
      default:
        return `
          background: ${theme.colors.greenBright};
          color: ${theme.colors.white};
          &:hover { background: ${theme.colors.ink}; color: ${theme.colors.white}; }
        `;
    }
  }}

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(1px); }
  &:focus-visible {
    box-shadow: 0 0 0 3px ${({ theme }) => `${theme.colors.greenBright}40`};
  }
`;
