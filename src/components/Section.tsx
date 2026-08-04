import styled from "styled-components";

export const Section = styled.section<{ $bg?: string; $pad?: string }>`
  background: ${({ theme, $bg }) => {
    if ($bg === "paper") return theme.colors.paper;
    if ($bg === "paperDim") return theme.colors.paperDim;
    return $bg ?? theme.colors.paper;
  }};
  padding: ${({ $pad }) => $pad ?? "6.25rem 0"};

  @media (max-width: 960px) {
    padding: ${({ $pad }) => $pad ?? "5rem 0"};
  }

  @media (max-width: 720px) {
    padding: ${({ $pad }) => $pad ?? "4.25rem 0"};
  }
`;

export const SectionHead = styled.div`
  max-width: 720px;
  margin-bottom: 3rem;

  h2 {
    font-size: clamp(1.9rem, 3vw, 2.7rem);
    margin: 0 0 0.95rem;
    line-height: 1.08;
  }

  p {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 1rem;
    line-height: 1.75;
  }

  @media (max-width: 720px) {
    margin-bottom: 2.25rem;
  }
`;
