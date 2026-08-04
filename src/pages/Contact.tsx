import { useState } from "react";
import styled from "styled-components";

type ContactRow = {
  label: string;
  value: string;
  href: string;
  isLink?: boolean;
};

type Department = {
  title: string;
  hours: string;
  whatsapp?: { value: string; href: string };
  note?: string;
  rows: ContactRow[];
};

const departments: Department[] = [
  {
    title: "Personal Enquiries",
    hours: "Monday to Friday: 8:00 – 16:00 CAT\nExcluding public holidays",
    whatsapp: { value: "Message us on WhatsApp", href: "https://wa.me/263770000000" },
    note: "*available to existing Nedbank customers only",
    rows: [
      { label: "Call us", value: "0800 700 000 (local)", href: "tel:0800700000" },
      { label: "Call us", value: "+263 4 700 000", href: "tel:+2634700000" },
      { label: "Email us", value: "Send us an email", href: "mailto:personalbanking@nedbank.co.zw", isLink: true },
    ],
  },
  {
    title: "Personal Banking New Business",
    hours: "Monday to Friday: 8:00 – 16:00 CAT\nExcluding public holidays",
    rows: [
      { label: "Call us", value: "+263 4 700 400", href: "tel:+2634700400" },
      { label: "Email us", value: "Send us an email", href: "mailto:newbusiness@nedbank.co.zw", isLink: true },
    ],
  },
  {
    title: "Business Banking",
    hours: "Monday to Friday: 8:00 – 16:00 CAT\nExcluding public holidays",
    rows: [
      { label: "Call us", value: "+263 4 700 100", href: "tel:+2634700100" },
      { label: "Email us", value: "Send us an email", href: "mailto:business@nedbank.co.zw", isLink: true },
    ],
  },
  {
    title: "Corporate & Institutional Banking",
    hours: "Monday to Friday: 8:00 – 17:00 CAT\nExcluding public holidays",
    rows: [
      { label: "Call us", value: "+263 4 700 200", href: "tel:+2634700200" },
      { label: "Email us", value: "Send us an email", href: "mailto:corporate@nedbank.co.zw", isLink: true },
    ],
  },
  {
    title: "Card & Digital Banking Support",
    hours: "Available 24/7",
    note: "For lost cards, disputed transactions, or app access issues",
    rows: [
      { label: "Call us", value: "+263 4 700 300", href: "tel:+2634700300" },
      { label: "Email us", value: "Send us an email", href: "mailto:digitalsupport@nedbank.co.zw", isLink: true },
    ],
  },
  {
    title: "Diaspora & International Banking",
    hours: "Monday to Friday: 8:00 – 16:00 CAT\nExcluding public holidays",
    rows: [
      { label: "Call us", value: "+263 4 700 500", href: "tel:+2634700500" },
      { label: "Email us", value: "Send us an email", href: "mailto:diaspora@nedbank.co.zw", isLink: true },
    ],
  },
];

type AccordionRow = {
  label: string;
  value: string;
  href: string;
};

type AccordionBlock = {
  heading: string;
  rows: AccordionRow[];
};

type AccordionEntry = {
  title: string;
  blocks: AccordionBlock[];
};

const accordionEntries: AccordionEntry[] = [
  {
    title: "Personal Banking – New Business Teams",
    blocks: [
      {
        heading: "New business",
        rows: [
          { label: "Local", value: "0800 700 400", href: "tel:0800700400" },
          { label: "International", value: "+263 4 700 400", href: "tel:+2634700400" },
        ],
      },
    ],
  },
  {
    title: "Corporate and Business Banking – New Business",
    blocks: [
      {
        heading: "Zimbabwe",
        rows: [
          { label: "Local", value: "0800 700 100", href: "tel:0800700100" },
          { label: "International", value: "+263 4 700 100", href: "tel:+2634700100" },
        ],
      },
    ],
  },
  {
    title: "Visa Debit Card Services (24/7 helpdesk)",
    blocks: [
      {
        heading: "During office hours",
        rows: [{ label: "International", value: "+263 4 700 300", href: "tel:+2634700300" }],
      },
      {
        heading: "Out of office hours",
        rows: [{ label: "International", value: "+263 4 700 301", href: "tel:+2634700301" }],
      },
    ],
  },
];

export function Contact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Hero>
        <div className="container hero-inner">
          <div className="copy">
          
          </div>
        </div>
      </Hero>

      <CallUsSection>
        <div className="container">
          <SectionIntro>
            <h2>Give us a call</h2>
            <p className="disclaimer">
              Please note that calls may be recorded for training and quality purposes. For more information please
              refer to our <a href="#privacy">Privacy Statement</a>.
            </p>
          </SectionIntro>

          <DeptGrid>
            {departments.map((dept) => (
              <DeptCard key={dept.title}>
                <h3>{dept.title}</h3>

                <p className="hours-label">Our operating hours are:</p>
                {dept.hours.split("\n").map((line, i) => (
                  <p className="hours-value" key={i}>{line}</p>
                ))}

                {dept.whatsapp && (
                  <a className="whatsapp" href={dept.whatsapp.href} target="_blank" rel="noreferrer">
                    {dept.whatsapp.value}
                  </a>
                )}

                {dept.note && <p className="note">{dept.note}</p>}

                <RowList>
                  {dept.rows.map((row, i) => (
                    <div className="row" key={i}>
                      <span className="label">{row.label}</span>
                      {row.isLink ? (
                        <a className="value link" href={row.href}>{row.value}</a>
                      ) : (
                        <span className="value">{row.value}</span>
                      )}
                    </div>
                  ))}
                </RowList>
              </DeptCard>
            ))}
          </DeptGrid>
        </div>
      </CallUsSection>

      <AccordionSection>
        <div className="container">
          {accordionEntries.map((entry, index) => {
            const isOpen = openIndex === index;
            return (
              <AccordionItem key={entry.title} $open={isOpen}>
                <button
                  type="button"
                  className="header"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="title">{entry.title}</span>
                  <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="content">
                    {entry.blocks.map((block, bIndex) => (
                      <div className="block" key={block.heading}>
                        <p className="block-heading">{block.heading}</p>
                        {block.rows.map((row) => (
                          <div className="row" key={row.label}>
                            <span className="row-label">{row.label}</span>
                            <a className="row-value" href={row.href}>{row.value}</a>
                          </div>
                        ))}
                        {bIndex < entry.blocks.length - 1 && <div className="divider" />}
                      </div>
                    ))}
                  </div>
                )}
              </AccordionItem>
            );
          })}
        </div>
      </AccordionSection>
    </>
  );
}

const Hero = styled.section`
  min-height: 100svh;
  position: relative;
  display: flex;
  align-items: flex-end;
  background: url("https://images.pexels.com/photos/2422287/pexels-photo-2422287.jpeg");
  background-size: cover;
  background-position: right;
  background-repeat: no-repeat;
  color: ${({ theme }) => theme.colors.paper};
  padding-bottom: 5rem;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.28);
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    margin-bottom: 2rem;
  }

  .copy {
    max-width: 32rem;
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
    line-height: 1.05;
    font-weight: 700;
    color: #ffffff;
  }

  @media (max-width: 900px) {
    min-height: 78svh;
    padding-bottom: 3rem;

    .copy {
      max-width: none;
    }
  }
`;

const CallUsSection = styled.section`
  background: ${({ theme }) => theme.colors.white};
  padding: 5.5rem 0 6.5rem;

  @media (max-width: 720px) {
    padding: 4.5rem 0 5rem;
  }
`;

const SectionIntro = styled.div`
  margin-bottom: 3.5rem;

  h2 {
    font-size: clamp(2.2rem, 4vw, 3rem);
    font-weight: 600;
    color: ${({ theme }) => theme.colors.greenDeep};
    margin-bottom: 1rem;
  }

  .disclaimer {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 0.95rem;
    max-width: 46rem;
    line-height: 1.6;

    a {
      color: ${({ theme }) => theme.colors.greenDeep};
      text-decoration: underline;
    }
  }
`;

const DeptGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const DeptCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.paperDim};
  border-radius: 22px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.05);
  padding: 2.5rem;

  @media (max-width: 720px) {
    padding: 2rem;
  }

  h3 {
    font-size: 1.9rem;
    font-weight: 600;
    line-height: 1.15;
    color: ${({ theme }) => theme.colors.slate};
    margin-bottom: 1.5rem;
  }

  .hours-label {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 1rem;
    margin-bottom: 0.2rem;
  }

  .hours-value {
    color: ${({ theme }) => theme.colors.slate};
    font-size: 1rem;
    line-height: 1.5;
  }

  .whatsapp {
    display: inline-block;
    margin-top: 1.5rem;
    color: ${({ theme }) => theme.colors.greenDeep};
    font-weight: 600;
    text-decoration: underline;
  }

  .note {
    margin-top: 1rem;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.slate};
  }
`;

const RowList = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;

  .row {
    display: grid;
    grid-template-columns: 8rem 1fr;
    align-items: baseline;
    gap: 1rem;
  }

  .label {
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.slate};
  }

  .value {
    font-size: 1.5rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.slate};
  }

  .value.link {
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.greenDeep};
    text-decoration: underline;
  }
`;

const AccordionSection = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: 3.5rem 0 5.5rem;

  @media (max-width: 720px) {
    padding: 3rem 0 4.5rem;
  }

  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
`;

const AccordionItem = styled.div<{ $open: boolean }>`
  background: ${({ theme }) => theme.colors.greenDeep};
  border: 1px solid ${({ theme }) => theme.colors.greenDeep};
  border-radius: 8px;
  overflow: hidden;

  .header {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    background: none;
    border: none;
    cursor: pointer;
    text-align: left;
    padding: 1.7rem 2rem;
    font-family: inherit;
  }

  .title {
    font-size: 1.4rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.white};
  }

  .chevron {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    color: ${({ theme }) => theme.colors.white};
    transition: transform 0.2s ease;
    transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  }

  .content {
    padding: 0 2rem 2.5rem;
  }

  .block {
    &:first-child .divider {
      margin-top: 2rem;
    }
  }

  .block-heading {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.white};
    opacity: 0.75;
    margin-bottom: 1rem;
  }

  .row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.6rem;
  }

  .row-label {
    font-size: 1.05rem;
    color: ${({ theme }) => theme.colors.white};
    opacity: 0.85;
  }

  .row-value {
    font-size: 1.6rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.white};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  .divider {
    height: 1px;
    background: rgba(255, 255, 255, 0.25);
    margin: 0 0 2rem;
  }

  @media (max-width: 600px) {
    .header {
      padding: 1.4rem 1.5rem;
    }

    .title {
      font-size: 1.15rem;
    }

    .content {
      padding: 0 1.5rem 2rem;
    }

    .row {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.3rem;
    }

    .row-value {
      font-size: 1.3rem;
    }
  }
`;