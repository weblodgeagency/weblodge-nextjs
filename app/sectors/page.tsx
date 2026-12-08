import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "Industry Sectors We Work In | MadeByShape",
  description:
    "MadeByShape work across a range of sectors within Branding and Web Design, for all different size of businesses.",
};

const SECTORS = [
  { name: "Fashion", text: "Ecommerce and brand work for fashion labels and retailers." },
  { name: "Fitness & Sports", text: "Websites and branding for fitness brands, gyms and sports businesses." },
  { name: "Health & Beauty", text: "Digital experiences for health, beauty and wellbeing brands." },
  { name: "Food & Drink", text: "Websites for restaurants, food guides, drinks brands and producers." },
  { name: "Luxury", text: "High-end websites for luxury brands and products." },
  { name: "Real Estate and Property", text: "Property websites that sell the lifestyle, not just the listing." },
  { name: "B2B Corporate", text: "Websites and branding for B2B and corporate clients." },
  { name: "Education", text: "Websites for schools, academies and education providers." },
  { name: "Talent Agency", text: "Websites for talent, modelling and creative agencies." },
];

export default function SectorsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Sectors
          </span>
          <h1>Industry Sectors We Work In</h1>
          <p>
            Working with small business and startup brands in various
            industry sectors through to large global organisations, we can
            help create a new brand identity to wow your audience.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="faq-list">
            {SECTORS.map((s) => (
              <div key={s.name} className="faq-item">
                <h3>
                  <a href="/work/">{s.name}</a>
                </h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
