import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "MadeByShape Reviews - Client Testimonials | MadeByShape",
  description:
    "What our clients say about MadeByShape — reviews from Gary Neville, Stoneletters, Inside Out Contracts and more.",
};

const TESTIMONIALS = [
  { quote: "Excited to share the launch of my new website! Thanks to the team at MadeByShape for their work in bringing it to life.", name: "Gary Neville", role: "" },
  { quote: "To say we're happy with what MadeByShape has created is an understatement, they really really hit the mark.", name: "Demie Loizou", role: "This Is Digital" },
  { quote: "The size and dynamics of the team strike the perfect balance… big enough to handle any question… small enough that you get proper one-on-one treatment.", name: "Jordan Stachini", role: "co&co" },
  { quote: "It felt great to be working with an experienced team… Shape created something better than we ever could have imagined.", name: "Hannah Wessel", role: "Co-Founder, Stoneletters" },
  { quote: "MadeByShape was amazing to work with. They did the branding for my new athleisure shop in Toronto, Canada… they completely nailed it.", name: "Gillian Medina", role: "Releve Clothing" },
  { quote: "Shape were so friendly, personable, and nothing was too much for them. They went above and beyond.", name: "Ashley Sinclair", role: "MAAS Marketing" },
  { quote: "Andy and his team are exceptional… I have worked with them for over four years on numerous projects, and the standard of work is outstanding.", name: "Trevor Dias", role: "TIME" },
  { quote: "It's really easy to communicate with Andy and his team… I believe MadeByShape are the best web design agency in Manchester.", name: "Arnold Ziza", role: "Godmade Clo" },
  { quote: "We were looking to revamp our website and tidy up our overall branding, MadeByShape have delivered exactly what we wanted and more!", name: "Aaron Greaves", role: "Millennium Care" },
  { quote: "Our website smashes our competitors websites out the park… how good it is, how easy it is to navigate… and how beautiful it is.", name: "Suzie Steel", role: "Operations Manager, The Plough" },
  { quote: "The quality of work has been brilliant and communication has always been smooth. I honestly can't fault them!", name: "Fiona King", role: "Three Little Words" },
  { quote: "Attentive, professional and a pleasure to work with. I'd highly recommend MadeByShape.", name: "Elspeth Biltoft", role: "Rosebud Preserves" },
];

export default function TestimonialsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Testimonials
          </span>
          <h1>What our clients say</h1>
          <p>People love us, and we love them.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="faq-list">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="faq-item">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <p>
                  <strong>{t.name}</strong>
                  {t.role ? ` — ${t.role}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
