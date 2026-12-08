// Full article bodies extracted from the LIVE madebyshape.co.uk post pages
// (fetched 2026-12-08 with a Mozilla user-agent). Paragraphs, headings,
// lists, blockquotes, tables, videos and EVERY inline image are in live
// order, with complete (untruncated) text. Inline HTML is limited to safe
// tags (<a>, <strong>, <em>, <u>, <br>) and is rendered with
// dangerouslySetInnerHTML by the post page. Image src/srcset/alt are the
// live values. The one exception to verbatim text: the Manchester post's
// heading is stored as "Let's create a Web Design&nbsp;Agency" — the live
// HTML source holds exactly that (a non-breaking space, which renders as a
// space). Do NOT remove the "&nbsp;": the live heading renders WITH a space.
export type BlogPostBlock =
  | { tag: "h2" | "h3" | "h4" | "p" | "blockquote"; html: string }
  | { tag: "ul" | "ol"; items: string[] }
  | { tag: "img"; src: string; srcset?: string; alt: string; caption?: string }
  | { tag: "video"; src: string; poster?: string }
  | { tag: "iframe"; src: string; title?: string }
  | { tag: "table"; html: string };

export const BLOG_POST_BODIES: Record<string, BlogPostBlock[]> = {
  "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries": [
    {
      "tag": "p",
      "html": "Launching one website into several markets sounds simple until the same page starts behaving differently in Manchester, Madrid and New York.<br><br>A banner changes. Prices switch currency. A form asks for the wrong postcode format. A campaign link redirects somewhere unexpected. None of these issues necessarily appear during a normal office check, especially when the team is testing from one location.<br><br>That is why international website QA needs its own pass before launch. The aim is not to test every possible visitor scenario. It is to catch the regional differences most likely to affect trust, conversion and usability.<br><br>MadeByShape has already covered <a href=\"https://madebyshape.co.uk/web-design-blog/how-web-development-teams-test-websites-across-different-locations/\">how development teams test websites across different locations</a>. For a multi-country launch, the useful next step is turning that principle into a short pre-launch checklist."
    },
    {
      "tag": "h2",
      "html": "1. Check What Changes by Country"
    },
    {
      "tag": "p",
      "html": "Start with the obvious differences. Does the site change language, currency, delivery information, legal text, product availability or campaign messaging according to location?<br><br>Write those rules down before testing. It is much easier to spot a problem when the expected behaviour is clear. If the UK homepage should show pounds and the US version should show dollars, that becomes a simple pass-or-fail check rather than a vague visual review."
    },
    {
      "tag": "h2",
      "html": "2. Test Redirects Without Assuming They Work"
    },
    {
      "tag": "p",
      "html": "Automatic redirects can be helpful, but they can also trap visitors on the wrong version of a site.<br><br>Check what happens when someone lands on a global URL from different countries. Then test whether they can still change region manually. A visitor travelling abroad, using a corporate network or simply preferring another language should not be forced into a version they cannot escape.<br><br>Also test campaign URLs directly. Paid ads and email links often bypass the homepage, so the landing page needs the same regional checks as the main site."
    },
    {
      "tag": "h2",
      "html": "3. Review Pricing and Offers as a Customer Would"
    },
    {
      "tag": "p",
      "html": "Regional pricing problems are easy to miss because the page can look completely normal.<br><br>Check currency symbols, decimal formats, tax wording, delivery thresholds and promotional dates. A campaign that ends at midnight in one market may still be live elsewhere. A discount written for UK customers may make no sense on the US version.<br><br>This is where content and development QA overlap. The code can be working exactly as built while the message is still wrong for the audience."
    },
    {
      "tag": "h2",
      "html": "4. Test the Mobile Version From Another Region"
    },
    {
      "tag": "p",
      "html": "International QA should not happen only on desktop. Many visitors will arrive from social ads, search results or email on a phone.<br><br>Check the important journey on a real device: navigation, forms, checkout, account creation and any location selector. Watch for banners or consent notices that take up too much of a small screen.<br><br>For a quick manual regional check on an iPhone, you can check out <a href=\"https://www.expressvpn.com/vpn-download/vpn-ios\">ExpressVPN's iPhone app</a> and compare what the site serves from another location. That is useful for spot checks, although a dedicated device-testing platform is still the better choice when the same checks need to be repeated across many devices and markets."
    },
    {
      "tag": "h2",
      "html": "5. Check Forms for Local Assumptions"
    },
    {
      "tag": "p",
      "html": "Forms are one of the fastest places to expose a site that was built around one country.<br><br>Test phone numbers, addresses, postcodes, state or county fields and date formats. A UK postcode field should not reject an Irish address. A US state dropdown should not appear for every market. Phone validation should not assume one number length.<br><br>Error messages matter too. If a user enters a valid local format and the site calls it invalid, confidence disappears quickly."
    },
    {
      "tag": "h2",
      "html": "6. Review Speed and Third-Party Services"
    },
    {
      "tag": "p",
      "html": "A website that feels fast from the development team's office may not feel fast from another country.<br><br>Test key pages over slower connections and pay attention to third-party services such as chat widgets, maps, video embeds, payment tools and consent platforms. If one of them loads late or fails in a region, the page should still remain usable.<br><br>BrowserStack's <a href=\"https://www.browserstack.com/guide/geolocation-testing\">guide to geolocation testing</a> is useful here because it shows how teams can validate location-dependent behaviour across browsers and devices rather than relying on one local setup."
    },
    {
      "tag": "h2",
      "html": "7. Give Someone the Wrong Version on Purpose"
    },
    {
      "tag": "p",
      "html": "One of the best final checks is to create the problem deliberately.<br><br>Open the wrong regional version. Change the country selector. Arrive from an old campaign link. Use a bookmarked page from another market. Then see whether the site helps you recover.<br><br>Good international UX is not only about serving the right version first time. It is also about making it easy to correct the choice when detection gets it wrong."
    },
    {
      "tag": "h2",
      "html": "Make Regional QA Part of Launch, Not an Extra"
    },
    {
      "tag": "p",
      "html": "Multi-country websites add complexity because content, development and marketing rules all meet in the same place.<br><br>The safest approach is to keep the final check practical. Confirm what should change by country. Test redirects and campaign links. Review prices and forms. Use real mobile devices. Check a few markets from outside your normal location.<br><br>MadeByShape's broader website development process puts testing and refinement inside the build rather than treating them as an afterthought. Regional QA works best in the same way.<br><br>You do not need to test every possible route through every country. You do need confidence that the important journeys behave the way the campaign, the customer and the business expect."
    }
  ],
  "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring": [
    {
      "tag": "p",
      "html": "Hiring a design firm sets the direction for your product long after the contract ends. The right team ships work your users adopt and your investors notice. The wrong team leaves you rebuilding six months later, behind schedule and short on trust with your own stakeholders."
    },
    {
      "tag": "p",
      "html": "Approaching the choice between product design companies based on portfolio shots puts you in a position where you miss the things that matter the most: how a team handles a tight deadline, a stakeholder who changes direction mid-sprint, or a codebase that resists every design decision. Price sheets and case study decks look similar across the board once you've seen ten of them. What separates a team worth hiring from one worth passing on shows up in the details — how they answer a hard question on a call, how they structure a contract, how they talk about a project that didn't go as planned."
    },
    {
      "tag": "p",
      "html": "We built this list at<a href=\"https://goodface.agency/\"> Goodface agency</a> after watching founders ask us the wrong questions. The right ones are below."
    },
    {
      "tag": "p",
      "html": "The ten criteria below dig past the visuals and show you how an agency actually works, day to day, decision by decision."
    },
    {
      "tag": "h2",
      "html": "<strong>Why this decision carries weight</strong>"
    },
    {
      "tag": "p",
      "html": "A design engagement that goes wrong costs more than the invoice."
    },
    {
      "tag": "p",
      "html": "A $40,000 project that goes wrong can end up closer to $100,000 once you add up:"
    },
    {
      "tag": "ul",
      "items": [
        "the second project to rebuild what the first one produced",
        "the market window you missed while the launch slipped",
        "the hours your team spent managing work that wasn't going anywhere",
        "the credibility you need to win back with your own stakeholders"
      ]
    },
    {
      "tag": "p",
      "html": "Every extra month on a failing engagement means throwing good money after bad."
    },
    {
      "tag": "p",
      "html": "The market can feel overwhelming today. AI tools have lowered the barrier to producing visually competent design, which means more agencies can show you screens that look finished."
    },
    {
      "tag": "p",
      "html": "Fewer can show you screens that were tested against real users and tied to a number your business actually tracks. That gap is exactly what the ten criteria below are built to surface."
    },
    {
      "tag": "h2",
      "html": "<strong>1. Portfolio depth</strong>"
    },
    {
      "tag": "p",
      "html": "Case studies should show you how the team thinks. For every project that catches your eye, ask:"
    },
    {
      "tag": "ul",
      "items": [
        "What problem did the project solve?",
        "What did the team measure before and after launch?",
        "What did the client get that their in-house team couldn't produce alone?"
      ]
    },
    {
      "tag": "p",
      "html": "Pay attention to variety too. A<a href=\"https://goodface.agency/\"> digital product design agency</a> that has only designed marketing sites will approach a complex SaaS dashboard differently from a team that has shipped multi-role platforms. Either one can be the right choice, depending on what you're building."
    },
    {
      "tag": "p",
      "html": "Ask for two or three references you can call directly, and set aside the time to actually call them. The most useful question is a simple one: what surprised you about working with this team, good or bad? An agency confident in its client relationships sends names and phone numbers within a day."
    },
    {
      "tag": "h2",
      "html": "<strong>2. A process you can follow before signing</strong>"
    },
    {
      "tag": "p",
      "html": "Few agencies can explain the process to you clearly in five minutes without opening a slide deck."
    },
    {
      "tag": "p",
      "html": "Ask them to map out a typical engagement for you:"
    },
    {
      "tag": "ul",
      "items": [
        "what happens in week one, week four, and week twelve",
        "which deliverables land at each stage",
        "who approves each deliverable, on your side and on theirs"
      ]
    },
    {
      "tag": "p",
      "html": "Ask what happens when research uncovers something that contradicts the original brief. Does the process bend, or does the team push forward on the original plan regardless? A rigid process that ignores new information usually produces a design that solves the wrong problem well."
    },
    {
      "tag": "h2",
      "html": "<strong>3. The people who touch your project</strong>"
    },
    {
      "tag": "p",
      "html": "Sales calls are often led by senior partners who never open a design file again once the contract is signed. Ask who designs, who codes, and who manages the account week to week. Get names and prior work samples, not job titles."
    },
    {
      "tag": "p",
      "html": "Find out how much of the work stays in-house and how much goes to subcontractors you'll never meet. A rotating bench of freelancers can work on a short engagement. On the other side, on a six-month project, it creates real risk, because continuity matters as much as skill."
    },
    {
      "tag": "p",
      "html": "A smaller senior team frequently outperforms a large agency that spreads junior staff across ten accounts at once. Team size doesn't guarantee results — direct accountability does."
    },
    {
      "tag": "h2",
      "html": "<strong>4. Communication rhythm</strong>"
    },
    {
      "tag": "p",
      "html": "Have a conversation about how often you'll hear from the team and through which channels. For most product teams, weekly calls combined with async updates in Slack or Notion keep the work moving. Monthly check-ins with no visibility in between slow a project down, and on a project tied to a launch date, those weeks add up fast."
    },
    {
      "tag": "p",
      "html": "Ask how the team records decisions. Without a written trail of why a flow changed or a feature got cut, the project gets hard to manage once new stakeholders join or people forget the details six weeks in."
    },
    {
      "tag": "p",
      "html": "Also ask how the team makes a call when there's no time to wait. If every question travels through three layers of approval, you'll feel it at the eleventh hour, right when your launch window starts closing."
    },
    {
      "tag": "h2",
      "html": "<strong>5. Technical fluency</strong>"
    },
    {
      "tag": "h3",
      "html": "<strong>Design that engineers can build</strong>"
    },
    {
      "tag": "p",
      "html": "When a design team hands static files to your engineers, it sets up a second project: rebuilding what was designed. Go over the handoff process in detail and check whether the team:"
    },
    {
      "tag": "ul",
      "items": [
        "builds with real component libraries in Figma",
        "writes specs your engineers can act on without a translation meeting",
        "shares a working prototype for complex interactions, so developers don't have to guess"
      ]
    },
    {
      "tag": "h3",
      "html": "<strong>Understanding constraints early</strong>"
    },
    {
      "tag": "p",
      "html": "Strong agencies design with engineering constraints in mind from the first sketch — screen states, edge cases, responsive behavior, loading states — rather than adding them once the mockups look finished. Ask to see an example of a design file they've handed to an engineering team, and ask that engineering team's lead what the handoff was like."
    },
    {
      "tag": "h2",
      "html": "<strong>6. Experience in your market</strong>"
    },
    {
      "tag": "p",
      "html": "Ten SaaS logos in a portfolio don't guarantee the right fit for a fintech product. Regulated industries, marketplaces, and platforms with layered permission structures each demand different design instincts. Ask how the agency approaches compliance requirements, data-dense interfaces, or multi-role dashboards if your product needs them."
    },
    {
      "tag": "p",
      "html": "An agency that asks sharp questions about your users and constraints during the sales call shows you how they'll operate once you're a client. Vague, generic questions on a discovery call usually predict vague, generic design work later."
    },
    {
      "tag": "h2",
      "html": "<strong>7. Research grounded in real users</strong>"
    },
    {
      "tag": "p",
      "html": "Ask how design decisions get made. Does the team run user interviews, usability tests, or A/B tests before committing to a flow? Or do they design from instinct and call it finished?"
    },
    {
      "tag": "p",
      "html": "A team that shows you a recording of a real usability test — a real user working through a real screen, hesitating at a confusing button — treats your product as a business problem worth investigating, not a visual exercise. Decisions backed by evidence hold up when a launch date gets tight and everyone's opinion starts competing for the final call."
    },
    {
      "tag": "p",
      "html": "Ask what they do when research contradicts a stakeholder's strong preference. The answer tells you whether design decisions in your project will follow evidence or follow whoever argues loudest in the room."
    },
    {
      "tag": "h2",
      "html": "<strong>8. A clear line to business outcomes</strong>"
    },
    {
      "tag": "p",
      "html": "Design should connect to numbers your team already tracks: signup conversion, activation rate, support ticket volume, retention at day thirty. Ask how the agency defines success for a project and how they check results after launch."
    },
    {
      "tag": "p",
      "html": "Ask which metric moved on their last three projects, and by how much. A team that names a number measured it — and that habit carries into your work too. A team that answers only with adjectives, without a number behind them, likely never tracked the outcome at all."
    },
    {
      "tag": "h2",
      "html": "<strong>9. Pricing and scope you can plan around</strong>"
    },
    {
      "tag": "p",
      "html": "The two common pricing models suit different kinds of work:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Fixed scope, fixed price</strong> fits a clearly defined deliverable, like a landing page or a design system.",
        "<strong>Time and materials</strong> fits ongoing product work, where requirements shift as the team learns more."
      ]
    },
    {
      "tag": "p",
      "html": "Learn which model the agency defaults to and what happens when scope grows mid-project, because it usually does."
    },
    {
      "tag": "p",
      "html": "Ask where the agency draws the line between a revision and a new request, since that line causes more contract disputes than almost anything else. An agency that stands behind its process puts all of this on paper without pushback."
    },
    {
      "tag": "h2",
      "html": "<strong>10. A partner who fits your team</strong>"
    },
    {
      "tag": "p",
      "html": "Timezone overlap, communication style, decision speed, and shared tooling decide whether a six-month engagement feels like a partnership or a grind. Ask how the agency handles disagreement with a client. Do they push back with reasoning drawn from research and prior projects, or do they design whatever gets approved fastest?"
    },
    {
      "tag": "p",
      "html": "Ask how they've handled a client relationship that went wrong. An agency willing to describe a real misstep, and what changed afterward, tells you more than a polished answer about a flawless track record ever could."
    },
    {
      "tag": "p",
      "html": "A team that leads with reasoning builds products that hold up after launch. That's the kind of partner worth hiring again for the next release."
    },
    {
      "tag": "h2",
      "html": "<strong>Red flags that predict problems</strong>"
    },
    {
      "tag": "table",
      "html": "<table><tbody><tr><td>Red flag</td><td>What it signals</td></tr><tr><td>Every project in the portfolio looks the same</td><td>Limited range, a template-driven approach</td></tr><tr><td>No metrics or measurable results shown</td><td>The agency can't connect design to outcomes</td></tr><tr><td>Sales team can't name who'll work on your project</td><td>Bait-and-switch staffing once the contract is signed</td></tr><tr><td>No mention of user research or testing</td><td>Decisions are made on instinct, not evidence</td></tr><tr><td>Vague answers about revision policy or scope changes</td><td>Disputes over cost and timeline later in the project</td></tr><tr><td>No post-launch support offered</td><td>You're on your own once real users hit real problems</td></tr></tbody></table>"
    },
    {
      "tag": "h2",
      "html": "<strong>Questions worth asking on a discovery call</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Walk me through a project that went wrong. What happened, and what changed afterward?",
        "Who will actually design and manage this project, day to day?",
        "What does post-launch support look like, and what does it cost?",
        "What would make you turn this project down?",
        "Can I talk to a client whose project had real challenges?"
      ]
    },
    {
      "tag": "h2",
      "html": "<strong>Checklist before you sign</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Portfolio reviewed for process and outcomes",
        "Two or three references checked, including at least one challenging project",
        "Names and prior work confirmed for the people who'll actually work on your project",
        "Communication cadence and documentation habits agreed in writing",
        "Design-to-engineering handoff process explained and shown",
        "Market or industry experience relevant to your product's constraints",
        "Research methods confirmed: interviews, usability tests, or A/B tests",
        "Success metrics defined and tied to numbers your team already tracks",
        "Pricing model, payment schedule, and revision policy in writing",
        "Fit confirmed through how the team handles disagreement and past mistakes"
      ]
    },
    {
      "tag": "h2",
      "html": "<strong>Putting the criteria to work</strong>"
    },
    {
      "tag": "p",
      "html": "Before you sign anything, take each agency on your shortlist through these ten points. Give each one a score, then sit down with your team and compare notes. Along the way, pay attention to how each agency handles your questions."
    },
    {
      "tag": "p",
      "html": "If a team can walk you through its reasoning on a sales call, you can expect the same clarity three months in, when the deadline is close and a design decision has to be made fast."
    },
    {
      "tag": "p",
      "html": "Goodface saw in the practice that your choice of agency decides what users see the first time they open your product, and how much rework ends up on your engineers' plates. No checklist can promise a perfect match. These ten criteria will help you set aside the agencies that give a great pitch and fall short on delivery, so you can focus on the one that backs up what it says."
    }
  ],
  "designing-an-itinerary-page-for-a-rhine-river-trip": [
    {
      "tag": "p",
      "html": "Itinerary pages are some of the hardest pages we see in travel design. They have to hold days, cities, maps, hotels, excursions and prices, and then squeeze all of it onto a phone screen that someone is scrolling on a train. Most of them try to show everything at once and end up showing nothing clearly."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=ea5c50bb9e041c6430e7b99a223b1684",
      "alt": "Rhine river picture with water surrounding",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=e554b7c8e929ba48cd0157824c4b8e46 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=5f61669159380b92f7c42b92749a042a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=967bdff2cdede4e85366f197c2fad080 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=82439072a547e849d417ea68f0630e76 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=c898af1e78a54cc0db0acf4daf117c97 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=87435ce2e814a9dd61f3592750319a44 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=f21a0d11a29c6fa67bf885d38ec50f19 2000w"
    },
    {
      "tag": "p",
      "html": "So we picked a worked example and thought it through properly. Here's how we'd approach an itinerary page for a river trip along the Rhine, with a few nights on land before or after the cruise, designed mobile first."
    },
    {
      "tag": "h2",
      "html": "Why river trips are a tricky brief"
    },
    {
      "tag": "p",
      "html": "Start with the device. Ofcom's research into <a href=\"https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025\">UK online habits</a> found that most of the time adults spend online is now on a smartphone. Whatever the itinerary looks like on a big monitor, the phone version is the one that has to work."
    },
    {
      "tag": "p",
      "html": "Then think about the geography. A Rhine itinerary isn't one destination. The river's catchment spans nine countries and is home to around 60 million people, according to the <a href=\"https://www.iksr.org/en/topics/rhine\">International Commission</a> that works to protect it. A single week might start in Switzerland, pass through France and Germany and finish in the Netherlands."
    },
    {
      "tag": "p",
      "html": "That's the core design problem. Multiple cities, multiple days, two very different types of stay and a price that changes depending on what you add. On a screen about the width of your hand."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=16ac487a5898df372f52f40574ff03be",
      "alt": "Shape April 2022 HR 72",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=edc81ffb11e8c1fe1e8bb4a71b9473db 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=b93cc8d6ce70c062e76a08b53c425509 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=e916e3af5d8a9696a2c15211a0638335 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=e8b9d7aeb4b7a4c2b62a7f991fa775a0 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=b8ea9257004ddd7ba5015c60bdfcb356 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=5e5ac3490d30877f3f8c91b6713fcdb8 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=304e150615f78f52296cf78c613bfca7 2000w"
    },
    {
      "tag": "h2",
      "html": "Showing a multi-city itinerary clearly on mobile"
    },
    {
      "tag": "p",
      "html": "This is a UX piece first and foremost: how travel sites can show multi-day, multi-city itineraries on a small screen, from the day-by-day layout to maps and pricing. The river trip is simply the worked example."
    },
    {
      "tag": "p",
      "html": "A good reference point is the way Celebrity River Cruises presents its cruise and land package. Its <a href=\"https://www.celebritycruises.com/river/cruise-and-land-package\">before-and-after city stays</a> let guests add nights in Budapest, Prague, Amsterdam or Lausanne around a sailing, with hotels, daily breakfast, ship transfers and a daily tour from its Discovery Collection included. The land portion is presented as part of the trip rather than an afterthought, which is exactly the mental model an itinerary page should support. Viking and AmaWaterways also sell pre- and post-cruise extensions, so the pattern is familiar to anyone shopping the category."
    },
    {
      "tag": "p",
      "html": "From a design point of view, that changes the shape of the page. The itinerary isn't \"a week on a ship\". It's \"a couple of nights in a city, a week on the river, maybe a few more nights somewhere else\"."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b",
      "alt": "Shape April 2022 HR 222",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=5074332a3a5940e0cb4772ade4652f5f 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=989b751e20b6d5f90fb556454db0bfa1 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=4cb11a9af2268a3e6f2def539a801fd2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=b6c17af32e944fa12a7ede58fcf3df5b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=b705953969da427a082c532b6ed25f4f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=14e2b70750e6a707222cb1feee468e72 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=e6cc3dd2c388ecb31350bea74ff96340 2000w"
    },
    {
      "tag": "h2",
      "html": "The page, from top to bottom"
    },
    {
      "tag": "p",
      "html": "Here's the structure we'd sketch first."
    },
    {
      "tag": "h3",
      "html": "The summary strip"
    },
    {
      "tag": "p",
      "html": "Before any detail, give people the whole trip in one glance. Start city, end city, number of nights on land and on the river, and the month. On mobile, this works best as a compact horizontal strip that sits just below the hero image."
    },
    {
      "tag": "p",
      "html": "If a visitor only reads one thing, it should be this."
    },
    {
      "tag": "h3",
      "html": "The day-by-day timeline"
    },
    {
      "tag": "p",
      "html": "This is the heart of the page. Each day becomes a collapsible row with a short title, the place name and one line about the highlight. Tap to expand for detail."
    },
    {
      "tag": "p",
      "html": "The <a href=\"https://design-system.service.gov.uk/patterns/step-by-step-navigation/\">GOV.UK Design System</a> has a step-by-step navigation pattern built on the same idea. It presents an end-to-end journey in logical steps, lists them in the order people need them and lets users expand each one. A holiday isn't a government form, but the logic transfers neatly."
    },
    {
      "tag": "p",
      "html": "We'd visually separate the land days from the river days. A different icon or background tint tells people instantly where they'll be sleeping."
    },
    {
      "tag": "h3",
      "html": "The map"
    },
    {
      "tag": "p",
      "html": "Maps are where most itinerary pages go wrong on mobile. A full interactive map often traps the scroll, so the user tries to move down the page and ends up panning across Germany instead."
    },
    {
      "tag": "p",
      "html": "We'd use a static, simplified route map by default, with numbered stops that match the timeline. A clear \"Open interactive map\" button can launch the full version for people who want it."
    },
    {
      "tag": "h3",
      "html": "Land stays as cards"
    },
    {
      "tag": "p",
      "html": "Each before or after stay deserves its own card. City name, hotel tier, what's included and one striking image. Keep the cards consistent so people can compare them quickly."
    },
    {
      "tag": "h3",
      "html": "The price block"
    },
    {
      "tag": "p",
      "html": "Pricing needs to be honest and readable. Show the starting price per person, say clearly what it includes and make the effect of adding a land stay obvious. Hidden extras discovered at checkout are the fastest way to lose trust."
    },
    {
      "tag": "h3",
      "html": "A sticky action bar"
    },
    {
      "tag": "p",
      "html": "On mobile, a slim bar at the bottom of the screen with the price and a \"Check dates\" button keeps the main action within reach without hijacking the page."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=e8baef7c87368691cf3174df92f45ae2",
      "alt": "Shape April 2022 HR 48",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=1c4ad9aa8f1373c38e2415dd8d96ba13 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=257b982e926eefdd521c8b696021a027 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=3b8920b0b50606e330de35d0e1dd6421 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=bc695779b36f243c2e4bced1736fc718 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=ff90dac79eed9244ec2e0cdc193ba240 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=0454d2d2c50759235ad641e25ad40b8a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=ecf9d0c91be3a1de40a6afd42d4d1928 2000w"
    },
    {
      "tag": "h2",
      "html": "Getting the small stuff right"
    },
    {
      "tag": "p",
      "html": "Itinerary pages are dense, and that density creates accessibility problems. Tiny map pins, cramped day toggles and small text links are hard to hit with a thumb."
    },
    {
      "tag": "p",
      "html": "The <a href=\"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html\">WCAG 2.2 guidance</a> on target size sets a minimum of 24 by 24 CSS pixels for interactive targets, with some exceptions. On a page full of toggles and pins, designing to that minimum, or larger, makes a real difference to how usable it feels."
    },
    {
      "tag": "p",
      "html": "A few other details we'd sweat:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Times in local time zones</strong>, labelled clearly.",
        "<strong>Readable place names</strong>, not just port codes.",
        "<strong>Image weight</strong>, so a page full of castles doesn't crawl on mobile data.",
        "<strong>A printable or saveable version</strong>, because people love to share itineraries with family."
      ]
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "alt": "Shape April 2022 HR 216",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=a6518fe8d7b0988b0f6ada147965c02e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=463986d358d7320d52f68748fbf9303a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=fb0ab6082afee88dbef9ea6864f6055c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=3fe789ce4676db0e0e624c47b574d7de 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=ec144cf1cffbc42c23065cab5781f655 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=9c5503b0b27b8c133a8b0870a5b975b6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=cdfd183b204efca1bcc9c37aefdd6610 2000w"
    },
    {
      "tag": "h2",
      "html": "What we'd test first"
    },
    {
      "tag": "p",
      "html": "Before polishing anything, we'd put a rough prototype in front of real users and ask a few simple questions. Can they tell where they'll be on day four? Can they find out what the land stay costs? Can they get back to the timeline after opening the map?"
    },
    {
      "tag": "p",
      "html": "If the answers are quick and confident, the structure works. If people hesitate, the layout needs another pass before anyone touches the visual design."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=9966cafba3d092a06dea332931965945",
      "alt": "Shape April 2022 HR 78",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=07506a104586683c76238967f8d3473c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=545f33900a468b48d28822cdd5063dc5 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=aa700143febc663e9f57ce92ff7e8fe7 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=be24889891f7dcba87cbe40ef8a89bc6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=486fe61d1295d0844c383406f8647a44 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=1b3464abbcc35c682e7a3cb0e6d2e5c2 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=cdecd1c6f3391d12194e7d1764507bde 2000w"
    },
    {
      "tag": "h2",
      "html": "The takeaway"
    },
    {
      "tag": "p",
      "html": "A Rhine itinerary is a lovely thing to design for, full of castles, vineyards and old towns. But the beauty only lands if the structure is clear. Summarise the trip first, let people expand the detail day by day, treat land stays as part of the journey and keep the price honest."
    },
    {
      "tag": "p",
      "html": "Get those right on a phone, and the desktop version will almost take care of itself."
    }
  ],
  "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio": [
    {
      "tag": "p",
      "html": "Bonifacio is the kind of place that looks impossible in real life. A medieval town sits on top of white limestone cliffs at the southern tip of Corsica, and the harbour below is reached through a narrow, winding inlet. For a traveller, that is pure magic. For a web designer, it's a puzzle."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=2309c71a7f3ab28a92aaacd8fa798257",
      "alt": "Bonifacio harbour filled with boats",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=4c0021d1d9c5ded5b57612499b253a48 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=195d4353ab48baf44fe0275f07bcf335 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=e7c53430bcc009bf20852ec0902860c3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=c090d349e765796c42b9b9e4a3152a91 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=5e5d6b186caa5e5b2c55c36856324609 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=1b1302910539b3467529e5d97933f214 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=6617d803f0a947f4c9b3b6cf0197661d 2000w"
    },
    {
      "tag": "p",
      "html": "How do you sell a port that most people have never heard of, can't picture and might struggle to find on a map? We spent some time looking at how luxury cruise and travel sites handle small, unfamiliar harbours, and there's a lot to learn from it, whatever you sell."
    },
    {
      "tag": "h2",
      "html": "The small-port problem"
    },
    {
      "tag": "p",
      "html": "Big-name destinations sell themselves. Put Santorini or the Amalfi Coast on a page and visitors fill in the rest from memory. A town like Bonifacio has no such head start."
    },
    {
      "tag": "p",
      "html": "That matters because the audience is huge. According to <a href=\"https://cruising.org/sites/default/files/2026-05/CLIA%20001%20Overview%20Global.pdf\">CLIA figures</a>, a record 37.3 million ocean-going cruise passengers sailed in 2025, up 7.7% on the year before. Plenty of them are repeat cruisers who have already ticked off the famous ports and want somewhere new."
    },
    {
      "tag": "p",
      "html": "The scenery is the hook. The waters around the town fall within the Bouches de Bonifacio Nature Reserve, which <a href=\"https://uk.france.fr/en/corsica/article/visit-bouches-bonifacio-nature-reserve\">France's tourism agency</a> describes as the largest in metropolitan France, at 80,000 hectares. That's a remarkable fact to hang a page on, but only if the design gives it room to breathe."
    },
    {
      "tag": "h2",
      "html": "What a luxury Mediterranean cruise page has to do"
    },
    {
      "tag": "p",
      "html": "At the top end of the market, a destination page has a harder job than a normal listing. It has to explain the place, justify the price and make the ship feel like part of the destination."
    },
    {
      "tag": "p",
      "html": "Silversea's page for a <a href=\"https://www.silversea.com/destinations/mediterranean-cruise.html\">luxury Mediterranean cruise</a> is a good example of this approach. It frames the region around \"ports of possibility\", naming the French Riviera, Trapani and Bonifacio, and makes a point that matters for places like this: its small ships can reach tiny harbours as well as major ports. The page leans on a header video, an image carousel and tabs for cruises, ships, regions and stories, with all-inclusive details and butler service close behind. Seabourn, Regent Seven Seas Cruises and Ponant also compete for the same travellers, and each builds its own story around smaller ports and quieter arrivals."
    },
    {
      "tag": "p",
      "html": "Notice the trick. The size of the harbour becomes the selling point. Instead of apologising for a tiny port, the page makes access to it feel exclusive."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=252f2b5f8f7161dcb9e75edd6e06b397",
      "alt": "Shape April 2022 HR 194",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=758d591ac37bace15cfca476223b08b0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=18f3b55b548c51880fec42134d3503a5 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=f0c3edddd3b201e933b86fcac7285543 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=04adc1e51a20714fa3ea7ba1bae3c7ef 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=e1fe1a1b32caaf3738c966a4f276b9da 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=31c2b6e61f5355a58ac1f4eeca4edb77 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=f5dfe8f7475d02667ef2c4121eefb600 2000w"
    },
    {
      "tag": "h2",
      "html": "Five design moves that make a tiny harbour feel big"
    },
    {
      "tag": "h3",
      "html": "1. Lead with the approach, not the quay"
    },
    {
      "tag": "p",
      "html": "The most memorable moment in Bonifacio is sailing in, with cliffs on both sides and the old town above. Good sites show that view first. A shot of the harbour wall from street level wouldn't sell anything."
    },
    {
      "tag": "h3",
      "html": "2. Let the ship's size become the story"
    },
    {
      "tag": "p",
      "html": "If a smaller vessel can do something a mega-ship can't, show it. A simple line about reaching smaller harbours, paired with an image of a ship sitting comfortably in a narrow inlet, does more than a paragraph of adjectives."
    },
    {
      "tag": "h3",
      "html": "3. Use motion, but carefully"
    },
    {
      "tag": "p",
      "html": "Header video is the luxury travel default, and it works. It also has a cost. Google's <a href=\"https://web.dev/articles/lcp\">web.dev guidance</a> says sites should aim for a Largest Contentful Paint of 2.5 seconds or less. A heavy hero video on a hotel Wi-Fi connection can blow straight through that."
    },
    {
      "tag": "p",
      "html": "We'd load a well-compressed poster image first, then bring in the video once the page is usable. The first impression should be beautiful and fast."
    },
    {
      "tag": "h3",
      "html": "4. Write images for everyone"
    },
    {
      "tag": "p",
      "html": "A destination page with dozens of photographs is only as good as its descriptions. The <a href=\"https://www.w3.org/WAI/tutorials/images/\">W3C image tutorials</a> explain how text alternatives should convey the purpose of an image, not just list what's in it. \"Ship entering Bonifacio harbour beneath limestone cliffs\" sells the experience to a screen reader user far better than \"boat\"."
    },
    {
      "tag": "p",
      "html": "Good alt text also helps the page make sense when images fail to load, which happens more often on a ship than you might think."
    },
    {
      "tag": "h3",
      "html": "5. Put the practical answers close to the dream"
    },
    {
      "tag": "p",
      "html": "Luxury buyers still have practical questions. Is the port a tender or a dock? How long is the stop? What's included? The best pages answer these right next to the hero imagery, not several clicks away in a PDF."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=040aa0e7024027cbcac1abbcc1691c9c",
      "alt": "Shape April 2022 HR 219",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=09dbd5f02c2104aef12de7ac79cde381 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=cd745e0d01348ecb3e8b9e49966512d2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=849d3439ed3fdc32647f35f3e3012954 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=bf356f6eec98aaa632018597cdd048e0 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=f654add90037995e93142145a44ee2bf 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=b7ed8a12b9688fcf44cc9f6fa722aaed 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=045eb4ea6ac7737a81390387eeae740c 2000w"
    },
    {
      "tag": "h2",
      "html": "Where it goes wrong"
    },
    {
      "tag": "p",
      "html": "The common mistakes are easy to spot once you've seen a few."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Every port looks the same.</strong> Generic sunset photos could be anywhere in the Mediterranean.",
        "<strong>The facts are buried.</strong> Visitors have to download a brochure to find out how long the ship stays.",
        "<strong>The page is too heavy.</strong> Beautiful assets that take ages to load lose visitors before the first scroll.",
        "<strong>There's no story.</strong> A list of ports isn't an itinerary. The page should explain why this route makes sense."
      ]
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28",
      "alt": "Shape April 2022 HR 98",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=73e57852d64664f4e963d781017d0a3b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=45c24b61459625d5b5de0448564716c8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=d720f6b65d2866fb0df1f86b6baf2e13 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=a21696d373ba066246af58d5f65d39a7 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=39519baa96f45489125cd83501f0247f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=437c414919ad00bd2138ba2d8697df4d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=aa28206c3f90d6b5ff48d274c0ac1d52 2000w"
    },
    {
      "tag": "h2",
      "html": "Small details that do a lot of work"
    },
    {
      "tag": "p",
      "html": "A simple locator map helps more than people expect. Showing Bonifacio at the southern tip of Corsica, a short hop from Sardinia, answers the \"where is that?\" question without a single extra sentence."
    },
    {
      "tag": "p",
      "html": "Local names help too. A line explaining that the stairway cut into the cliff face is known as the King of Aragon's Staircase gives readers something to remember, search for and talk about."
    },
    {
      "tag": "p",
      "html": "Then there's sequencing. Placing the port within the full route, between a busy Riviera stop and a quieter Sardinian bay, helps visitors understand the rhythm of the trip. Luxury buyers aren't only comparing ports. They're comparing how a whole week will feel."
    },
    {
      "tag": "h2",
      "html": "What we'd take from it"
    },
    {
      "tag": "p",
      "html": "You don't need to sell cruises to learn from this. The same lessons apply to any product that's unfamiliar, expensive or hard to picture."
    },
    {
      "tag": "p",
      "html": "Start with the most striking moment and show it first. Turn what looks like a weakness into the reason to choose you. Keep performance in check so the design doesn't sink under its own weight. And write every image description as if it's the only thing a visitor will see."
    },
    {
      "tag": "p",
      "html": "Bonifacio is small, but it doesn't feel small when it's sold well. That's the job of good design: making the right thing feel as big as it really is."
    }
  ],
  "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility": [
    {
      "tag": "p",
      "html": "You have just started your small business. Or maybe you created it years ago. It doesn’t matter. What matters is that you have reached the point where you started thinking about how to make it visible."
    },
    {
      "tag": "p",
      "html": "And you are on the right track. Brand visibility is becoming more important than ever. With the rise of AI tools and growing competition, simply doing <em>basic</em> SEO and content marketing is not enough. But doing <em>good </em>SEO and content can be exactly what helps your business stand out and get noticed."
    },
    {
      "tag": "p",
      "html": "In this guide, we’ll walk through four SEO and content marketing strategies that can help you build your online brand visibility and support your overall digital marketing efforts."
    },
    {
      "tag": "h2",
      "html": "1. Build a website. It’s the foundation"
    },
    {
      "tag": "p",
      "html": "If you don’t have a website, you lose a lot of opportunities to get visible. Your website is like an authentic home for your small business. This is where you build your own voice, show what you offer, and explain what makes you different from other brands."
    },
    {
      "tag": "p",
      "html": "Besides, how can search engines and AI tools find your business if you don’t have a website for them to find?"
    },
    {
      "tag": "p",
      "html": "You can have your business only on Instagram and think that maybe it’s enough. But if you want to build strong brand visibility, you need to give people and search engines a place to find out more about your business."
    },
    {
      "tag": "p",
      "html": "Your site will also become the foundation for SEO and content marketing. This is where you’ll share your guides, case studies, original insights, and expert content."
    },
    {
      "tag": "p",
      "html": "From there, you can also <a href=\"https://adsy.com/\">get more information</a> about off-page tactics like guest posting, link insertions, and digital PR. All these strategies will ultimately compound and make your small business more visible online."
    },
    {
      "tag": "p",
      "html": "So, <a href=\"https://madebyshape.co.uk/web-design-blog/what-makes-a-good-website-12-things-we-look-for-as-web-designers/\">build a website</a>. It doesn’t have to be perfect, but there are some basic things you should keep in mind if you want it to bring real SEO value:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Do </strong><strong>keyword research</strong><strong>.</strong> It can help you understand what your target audience is actually searching for. But don’t look at keywords alone. Think about the search intent behind them and what people actually expect to find.",
        "<strong>Make sure your website loads fast.</strong> If a page takes minutes to load, people will quickly leave. Make sure your important pages load quickly and are easy for both users and search engines to access.",
        "<strong>Use keywords, but also provide context.</strong> With AI tools becoming more common, simply using the right keywords is not enough. Context is what can make a real difference.",
        "<strong>Design it well and make it look professional.</strong> If you want to make a good impression, your website should look professional and be easy to navigate. A clear structure also makes it easier for search engines to navigate your site.",
        "<strong>Make your website easy to understand.</strong> Use clear page titles, headings, descriptive URLs, and internal links. These are also important parts of on-page SEO<strong>. </strong>They help both users and search engines understand what each page is about."
      ]
    },
    {
      "tag": "h2",
      "html": "2. Write genuinely useful blog posts and other content"
    },
    {
      "tag": "p",
      "html": "After you get your website done, it’s time to fill it with great content. And the more useful content you have, the more opportunities you have to improve your brand visibility."
    },
    {
      "tag": "p",
      "html": "This is where blog posts come in. They are a great way to add more content to your website and make <a href=\"https://onlineoptimism.com/blog/integrating-seo-with-other-marketing-channels/\">SEO integration</a> part of your content strategy at the same time."
    },
    {
      "tag": "p",
      "html": "With the right content planning, you can also cover more topics your audience actually cares about."
    },
    {
      "tag": "p",
      "html": "There are many formats you can experiment with. Such as:"
    },
    {
      "tag": "ul",
      "items": [
        "Expert interviews and round-ups",
        "Guides and checklists",
        "Listicles",
        "Regular educational blog posts",
        "Case studies",
        "Original research and data",
        "And much more"
      ]
    },
    {
      "tag": "p",
      "html": "Try to diversify your formats. This will make your blog more interesting for your readers."
    },
    {
      "tag": "p",
      "html": "But that’s not all. There are also some simple tactics you should know about. They can help increase your SEO value and your chances of getting visible in AI-powered search."
    },
    {
      "tag": "p",
      "html": "Here is a short list:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Make your content relevant to your niche.</strong> Don’t write about random topics just to get more traffic. Focus on things that are actually connected to your business and useful to your audience.",
        "<strong>Make blog posts around queries people might search for.</strong> Think about what questions your potential customers may have and what information they are looking for.",
        "<strong>Write about real examples and real cases.</strong> Share your own experience, results, or insights when you can.",
        "<strong>Do something unique that nobody else has done.</strong> Don’t just repeat the same information that already exists on dozens of other websites. Add your own research, examples, opinions, or data to make your content different."
      ]
    },
    {
      "tag": "p",
      "html": "These tactics can help build your brand visibility not only in search engines and LLMs, but also within real communities. If your blog post is really useful, a reader may simply recommend it to someone else or mention your brand somewhere else."
    },
    {
      "tag": "h2",
      "html": "3. Build backlinks"
    },
    {
      "tag": "p",
      "html": "Having great content on your website is important. But what happens when other websites start talking about you too? You reach new audiences, bring more people to your website, and build a stronger online presence."
    },
    {
      "tag": "p",
      "html": "Backlinks can help with that. When relevant and trustworthy websites link to your content, they can bring you referral traffic."
    },
    {
      "tag": "p",
      "html": "Besides that, these links can also help AI tools and <a href=\"https://madebyshape.co.uk/web-design-blog/proven-strategies-to-stay-on-top-of-google-search-rankings/\">search engines</a> understand your brand better. And this can give you more chances to get visible there too."
    },
    {
      "tag": "p",
      "html": "But backlinks don’t happen by themselves. You need to give other websites a reason to mention you. Luckily, there are plenty of ways to do that."
    },
    {
      "tag": "p",
      "html": "Here are some of the most common ones:"
    },
    {
      "tag": "h3",
      "html": "Write guest posts"
    },
    {
      "tag": "p",
      "html": "One of the greatest backlink strategies is writing blog posts for other websites. Of course, it’s not always as simple as writing content for yourself. But, hey, backlinks can’t come from nowhere. You need to do some work to make them happen."
    },
    {
      "tag": "p",
      "html": "And one of the first steps is <em>outreach</em>."
    },
    {
      "tag": "p",
      "html": "Find relevant websites in your niche where your content could be a good fit. You can do this by yourself or get ready-made guest posting website lists on specialized platforms or from freelancers."
    },
    {
      "tag": "p",
      "html": "After you do that, think about a topic you could cover for them and reach out with your idea."
    },
    {
      "tag": "p",
      "html": "But don’t be just like, <em>“Hey, I’m trying to build a backlink profile for my website. Help me.” </em>Nope. That’s not how it works."
    },
    {
      "tag": "p",
      "html": "Try to be professional, personalize each email, and explain what value you can bring to the other website. A good guest post should be useful for <em>both sides</em>. That’s the whole point of it."
    },
    {
      "tag": "h3",
      "html": "Get included in existing listicles"
    },
    {
      "tag": "p",
      "html": "Another tactic for building backlinks is getting included in listicles. You can suggest writing a listicle for another website yourself. But you can also find existing ones and try to get your small business included in them."
    },
    {
      "tag": "p",
      "html": "Again, the same rule applies. The listicle should be relevant to your niche and published on a credible and trustworthy website. And, again, you won’t skip outreach here either."
    },
    {
      "tag": "p",
      "html": "Explain why your business would actually be useful for their readers and what you can add to the list."
    },
    {
      "tag": "h3",
      "html": "Collab with other websites or experts"
    },
    {
      "tag": "p",
      "html": "We already mentioned collaboration as one of the content formats you can use to diversify your content. But it can also bring you valuable mentions and backlinks."
    },
    {
      "tag": "p",
      "html": "You can create expert round-ups, conduct interviews, or work with experts and websites in your niche. In this type of content, you can naturally include links to their websites."
    },
    {
      "tag": "p",
      "html": "They may also share your content with their audience. Or mention it on their own website as well. This can bring you even more visibility and potentially more backlinks."
    },
    {
      "tag": "h2",
      "html": "4. Be visible on Reddit and other forums"
    },
    {
      "tag": "p",
      "html": "People still want real human opinions. And Reddit is one of the places they go to find them."
    },
    {
      "tag": "p",
      "html": "People look for recommendations, personal experiences, and answers to very specific questions. And sometimes, these questions aren’t covered in regular blog posts. That makes platforms like Reddit useful for AI-powered search too."
    },
    {
      "tag": "p",
      "html": "So, Reddit and other human opinion platforms can also be part of your <a href=\"https://madebyshape.co.uk/search-engine-optimisation-manchester/\">SEO content strategy</a> and brand visibility strategy."
    },
    {
      "tag": "p",
      "html": "But don’t go there just to promote your brand. People can easily tell when you are trying to sell something."
    },
    {
      "tag": "p",
      "html": "Instead, bring real value. Answer questions. Share your experience. And mention your product or service only when it actually makes sense and can solve someone’s problem."
    },
    {
      "tag": "h2",
      "html": "Final thoughts"
    },
    {
      "tag": "p",
      "html": "Building online brand visibility is not about doing one SEO trick and hoping people will find you. It’s about building a strong online presence from different sides."
    },
    {
      "tag": "p",
      "html": "Build a website, create useful content, get mentioned on other trusted websites, and be present where people share real opinions. Most importantly, don’t create content just to rank. Give people something genuinely useful."
    },
    {
      "tag": "p",
      "html": "If you do that consistently, you can build visibility not only in search engines and AI-powered search, but also among real people."
    }
  ],
  "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing": [
    {
      "tag": "p",
      "html": "A career in the creative industry rarely follows a straight line, as today you are putting together a brand book for a local coffee shop, and a couple of years from now you are already in charge of the advertising strategy for an entire brand. Such a route is entirely realistic if you understand how the market is structured and which skills are valued in it. In this article, we will explain how to go from design to digital marketing and where to find suitable vacancies."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=0e0add786069dd8953d18088c8ac8d8a",
      "alt": "Laptop design keyboard",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=9e533c125bd0526123918eae579d2d88 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=6ac699598e3b3b2ad53fc72253b3645e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=4690d54a4241b361384778962895fda8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=615126c9b61ab5d7639b219f6d8a3dfd 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=b8baff2e043bf951d408a49488abb501 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=115d49852d1a400b687b1827828235b8 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=a97f0944948d04537a6d766e51043ded 2000w"
    },
    {
      "tag": "h2",
      "html": "Bigger Than a Portfolio: How the UK Creative Market Hires Now"
    },
    {
      "tag": "p",
      "html": "The UK creative sector has long ceased to be a niche for the chosen few, with DCMS data showing 2.46 million jobs in it in 2025, which is 17.3 per cent more than in 2019. Along with the market, the bar has also risen, because a pretty portfolio is no longer enough for employers, and a neatly prepared <a href=\"https://uk.jooble.org/career-advice/experience-letter-sample-tips-and-examples/\">experience letter</a> from a previous employer often removes questions about the position, responsibilities, and the candidate's real contribution even before the first interview."
    },
    {
      "tag": "p",
      "html": "At the same time, the geography of the market is uneven. London accounts for 30.3 per cent of jobs in the creative industries; another 16 per cent go to the South East of England, yet the rest of the country is not standing still either, as in the sectors overseen by DCMS, the number of jobs in the North West has grown by 26.3 per cent since 2019. So a strong career no longer requires a move to the capital."
    },
    {
      "tag": "p",
      "html": "The structure of the market itself is no less important. 93 per cent of creative companies in the country are micro-businesses with a staff of fewer than ten people, and the share of the self-employed in the industry reaches 28 per cent compared to 14 per cent for the economy as a whole. In other words, many careers begin with freelancing or a small studio, where experience accumulates quickly, and few documentary traces remain. This is precisely why we advise gathering confirmations of your work right from the start."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=bc21c3c1996f8027d0a893ce33b98d3e",
      "alt": "Shape April 2022 HR 91",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=8606b55c04aca72f5664b7bd29844c51 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=4dc96c69226eadd45e489691df2c0d34 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=26d3980c1f4a3fca292d43fc32189ab6 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=a0b55baaaff5614c411c413a72b9cd20 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=8c6d590e2aafe11c67a0aa7d6e579023 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=5306b334099d8c316560d12ce6d44e6a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=1f5b00aac4091cb0637d0ea491520641 2000w"
    },
    {
      "tag": "h2",
      "html": "From Moodboards to Metrics: Skills That Travel Well"
    },
    {
      "tag": "p",
      "html": "The transition from design to digital marketing is scary only on paper, because a significant portion of the necessary competencies is already possessed by a designer. Here are the skills that transfer from one profession to another with almost no losses:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Visual hierarchy and a sense of brand</strong>, which directly turn into strong advertising creatives;",
        "<strong>Understanding of UX and the user journey</strong>, without which a high-conversion landing page cannot be built;",
        "<strong>The ability to present an idea</strong> and defend it before a client;",
        "<strong>The habit of working</strong> according to a brief and within tight deadlines."
      ]
    },
    {
      "tag": "p",
      "html": "What a designer usually lacks is analytics, meaning working with data, A/B tests, and an understanding of how creatives affect sales. These gaps are closed faster than it seems, especially if you start with hybrid roles like digital designer or content designer, where visuals and metrics live side by side."
    },
    {
      "tag": "p",
      "html": "Besides, such a transition pays off financially as well. According to preliminary DCMS estimates, in April 2025 the median annual earnings of employees in the creative industries were 45,822 pounds, whereas for the British economy as a whole this figure equalled 32,890 pounds. Thus, investments in adjacent skills work not only for the portfolio but also for the salary."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=663bbe1d3edd90a6b88594349989b0e2",
      "alt": "Shape April 2022 HR 221",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=bfe9a1ed8114fe8aa16ab2517974f294 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=a24bc5fff07af9ffc5816beae34af649 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=59d452020b5d01b1b01e466f0c480bee 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=ace6c17c2e0ead110ec7ebd70fd5b1c1 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=60d8500e5ab53c74196bff4867ac610a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=97290e0f011d39791f0d7ad72d982409 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=da51b1d0d042093e3279c186f2aaa672 2000w"
    },
    {
      "tag": "h2",
      "html": "Where Creative Vacancies Actually Live"
    },
    {
      "tag": "p",
      "html": "Creative job openings can be found anywhere from studios' websites to industry portals and headhunting firms, but a good choice would be to use an aggregator like Jooble that will list openings from many sources in one place. The service has been working in 66 countries for more than 15 years, offering around 9 million vacancies per day with another 300,000 added every day."
    },
    {
      "tag": "p",
      "html": "The platform's audience is appropriate, with up to a million people searching for jobs through Jooble every day and 90 million candidates visiting the site monthly. The service is free for job seekers, while listings undergo checks, and spam, phishing, and inappropriate publications are blocked. For freelancers and juniors, the latter point is especially important. Apart from the search results themselves, Jooble features tools useful at various stages of a career transition."
    },
    {
      "tag": "table",
      "html": "<table><tbody><tr><td>Jooble tool</td><td>What it does</td><td>When it helps most</td></tr><tr><td>Job alerts</td><td>Sends fresh, relevant listings to your inbox</td><td>While you are still employed and searching quietly</td></tr><tr><td>Smart tags</td><td>Highlights key benefits and job conditions at a glance</td><td>Comparing studio, hybrid and remote offers</td></tr><tr><td>Recommendations</td><td>Suggests roles beyond one job title, based on daily posting data</td><td>Moving from design into marketing</td></tr><tr><td>CV builder</td><td>Builds free ATS-friendly CVs with AI guidance</td><td>Tailoring separate CVs for agencies and in-house teams</td></tr><tr><td>Salary information</td><td>Shows market pay for the positions you target</td><td>Preparing to negotiate an offer</td></tr></tbody></table>"
    },
    {
      "tag": "p",
      "html": "The application for iPhone, iPad, and Android allows you to do all the exact same things between client meetings. One way or another, the main trump cards remain yours: a regularly updated portfolio, a resume tailored to a specific role, and documents confirming experience. When all three elements are ready, job hunting turns from a lottery into an understandable process."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9",
      "alt": "Shape April 2022 HR 193",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=b30bc71569534a467c37da91f15b34c4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=3c99b029b956b917f32d4d9b45cca969 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=00f97f281f5e81e47b3a05f0452f2085 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=cc0067f08d998a8373255dcb156e4fb6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=44f71c964877144835874594d2a98057 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=13401284f061cae78b7dc71455165606 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=a6956969c9ceabeb4611cce06ea1a18b 2000w"
    },
    {
      "tag": "h2",
      "html": "Your Next Chapter Starts With One Search"
    },
    {
      "tag": "p",
      "html": "A creative career in the UK is built not on luck, but on a combination of skills, confirmed experience, and the ability to look for opportunities where they truly exist. Design is an excellent starting platform, and digital marketing is a logical continuation for those who are ready to make visual friends with numbers. Start small, gather your documents, and let suitable vacancies find you."
    }
  ],
  "how-to-choose-a-web-design-and-ux-agency-in-london": [
    {
      "tag": "p",
      "html": "Finding the right agency to build or refine a website takes careful planning. London hosts hundreds of digital studios, making the selection process challenging for growing brands. Screening candidates with a clear framework protects your budget and delivers a product that converts."
    },
    {
      "tag": "p",
      "html": "Teams that prioritize user needs build products that retain visitors and increase revenue. Spending time upfront to evaluate potential partners saves resources throughout development. Keep reading to learn more."
    },
    {
      "tag": "h2",
      "html": "Define Your Digital Product Goals"
    },
    {
      "tag": "p",
      "html": "Find the right design partner with a clear understanding of your business objectives. Knowing your project scope before booking discovery calls keeps team discussions focused on measurable targets. Clear targets make evaluating agency capabilities much easier."
    },
    {
      "tag": "p",
      "html": "Outline exact project needs before scheduling initial consultation calls. Document current user pain points, conversion bottlenecks, and key features needed in the new layout. Establishing internal agreement on goals helps agencies present tailored proposals during pitching. Detailed requirements reduce the risk of scope creep mid-project."
    },
    {
      "tag": "h2",
      "html": "Evaluate UX and Web Design Experience"
    },
    {
      "tag": "p",
      "html": "For companies planning a website redesign, the right partner should bring expertise in both visual design and user experience. When comparing <a href=\"https://agency.uxplanet.org/london/\">UX agencies in London</a>, look beyond portfolio aesthetics and evaluate their research process, UX strategy, information architecture, usability testing, and experience designing websites for similar businesses. Selecting top design partners centers less on surface visuals and more on conversion, retention, and product clarity."
    },
    {
      "tag": "p",
      "html": "Examine past client projects to confirm the agency has handled similar technical requirements. Hire an agency that matches your specific product challenge with a team that solved that exact issue in production. Reviewing relevant case studies confirms the team can manage complex user journeys. Case studies demonstrate how designers overcome technical roadblocks during real deployments."
    },
    {
      "tag": "h2",
      "html": "Inspect the Agency Research and Testing Process"
    },
    {
      "tag": "p",
      "html": "User testing forms the foundation of effective web architecture. Reputable agencies follow a clear, user-centered process running from initial discovery and wireframes through testing and iteration. Thorough research prevents expensive design revisions late in the development cycle. Structured discovery sessions clarify <a href=\"https://elementor.com/blog/what-is-a-target-audience/\">target audience behaviors</a> before coding starts."
    },
    {
      "tag": "p",
      "html": "Validate how candidates gather user feedback during the build phase. Skipping user testing or validation leads to assumption-heavy builds that visitors quickly abandon. Asking for sample usability reports reveals how an agency transforms raw user feedback into actionable design updates. Iterative testing keeps products aligned with real customer expectations."
    },
    {
      "tag": "h2",
      "html": "Verify Senior Talent and Team Structure"
    },
    {
      "tag": "p",
      "html": "Team composition influences project delivery and software quality. Leading design firms assign practitioners with at least 7 years of hands-on experience who take full ownership of results. Inquire about who will handle day-to-day production before signing contracts. Direct access to experts keeps project momentum high."
    },
    {
      "tag": "p",
      "html": "Confirm whether the agency relies on senior designers or delegates work to junior staff. Direct access to seasoned specialists improves project velocity and keeps communication clear. Dedicated account managers prevent misunderstandings during complex build cycles. Stable project teams deliver cleaner results with fewer revisions."
    },
    {
      "tag": "h2",
      "html": "Review Key Criteria for Agency Selection"
    },
    {
      "tag": "p",
      "html": "Evaluating multiple agencies requires looking at standardized <a href=\"https://blog.hubspot.com/website/ux-metrics\">performance metrics</a>. Clear frameworks make comparing proposals simpler and more objective across vendors. Focus on these five core pillars:"
    },
    {
      "tag": "ul",
      "items": [
        "Service diversity",
        "Portfolio mastery",
        "Technical skill",
        "Creative innovation",
        "Client reviews"
      ]
    },
    {
      "tag": "p",
      "html": "Comparing options against measurable standards keeps personal bias out of vendor selection. Systematic evaluation highlights teams capable of delivering high return on investment. Standardized metrics clarify value before contract execution."
    },
    {
      "tag": "h2",
      "html": "Assess Cultural Fit and Communication"
    },
    {
      "tag": "p",
      "html": "Smooth collaboration requires shared values and open communication channels. Schedule face-to-face meetings or video calls to test team dynamics and responsiveness. Working with transparent communicators reduces friction throughout multi-month digital projects. Shared working styles build stronger trust between internal teams and external agencies."
    },
    {
      "tag": "p",
      "html": "Clear project management tools keep stakeholders informed at every design stage. Establish weekly check-ins to monitor progress, review wireframes, and give actionable feedback. Consistent updates keep production schedules moving without unexpected delays. Collaborative teams resolve feedback quickly to maintain project momentum."
    },
    {
      "tag": "h2",
      "html": "Compare Pricing Models and Value Realization"
    },
    {
      "tag": "p",
      "html": "Understanding pricing structures helps teams manage digital design budgets effectively. Most studios quote projects using fixed project fees or time-and-materials arrangements. Request detailed breakdowns to verify what services each estimate includes. Clear cost structures prevent unexpected budget overruns during execution."
    },
    {
      "tag": "p",
      "html": "Value realization extends past initial website launch dates. Choose partners offering structured post-launch support and ongoing performance optimization. Long-term support maintains platform stability as site traffic expands. Ongoing optimization protects digital investments long after launch day."
    },
    {
      "tag": "p",
      "html": "Selecting the right web design partner shapes your digital presence for years. Comparing agencies on methodology, senior talent, and clear business outcomes sets up your project for success. Thoughtful evaluation converts design investments into long-term commercial growth."
    },
    {
      "tag": "h2",
      "html": "Did you know?"
    },
    {
      "tag": "p",
      "html": "MadeByShape are a branding and web design agency who work with clients all over the world, with many in London, UK. Meetings can be face to face in London, or done virtually over Google Meet to make sure the project runs smoothly. A <a href=\"https://madebyshape.co.uk/work/\">portfolio of work</a> can be seen online, and you can find out more about <a href=\"https://madebyshape.co.uk/about/\">the team</a> behind the business to know who would be working on your project"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=f0816682ddf29b7114cc9c2857711724",
      "alt": "Shape April 2022 HR 212",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=b6c1b27a03ab3cf3a77faf3f1dc31f09 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=0f3b3164475f4d1c82701e6f655909bd 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=2714db37684f39b0deafa8543febfd60 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=37e9055bbda5b22b2fcc162528be87c9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=464920201708505b19a8643d461ad741 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=5076b57e5421b9810a8ee7888f2faee3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=c78de3bdf51d837bda41adbadb0b01fb 2000w"
    }
  ],
  "our-culture-our-value-our-studio": [
    {
      "tag": "h2",
      "html": "We are proud of our culture"
    },
    {
      "tag": "p",
      "html": "The spaces we inhabit shape us. When you spend more than 30 hours a week in one place with the same people, it becomes a big part of your life. Beyond being productive and collaborative, it’s important that we identify with the places we spend our days. Much like a home, each person in our team has contributed to how our studio space looks and feels. We aren’t just creating a space, we’re creating our history, and each team member is a part of that. Our creative energy is reflected in the atmosphere that greets clients who visit us."
    },
    {
      "tag": "p",
      "html": "In 2010, co-founders <a href=\"https://madebyshape.co.uk/about/andy-golpys/\">Andy</a> and <a href=\"https://madebyshape.co.uk/about/jason-mayo/\">Jason</a> were busy planning the inception of Shape. One item on the list was a central Manchester studio. After all, most businesses would aim for a city centre studio to get in front of the eyes of the masses. But <a href=\"https://madebyshape.co.uk/\">MadeByShape</a> was intended to be a different kind of agency that required a different approach."
    },
    {
      "tag": "p",
      "html": "Of all the elements that make us successful, location is perhaps the least important. Driving up the cost of a workspace wouldn’t necessarily reward us with a better quality of life, creativity and innovation. Instead, from our studio in our Atherton home, we chose to focus our efforts on nurturing skills development and quality of life. Now, it’s clear we made the right choice. Our team has grown steadily, with care. We like to look for the potential in people and invest. It’s given us the capability to tackle large-scale and challenging projects and come out on top."
    },
    {
      "tag": "p",
      "html": "We always look for ways to fortify our approach and show our clients that, when they choose to work with us, they work with a team of highly skilled people. Our cohesive team fosters close relationships with all our clients. There is no production line here, or gatekeepers controlling access to those working on your projects. No one person is responsible for bridging the gap between you and your project. We don’t allow procedure to get in the way of success. We can be a voice of advice, creativity, logistics, innovation. We’ll always look for ways to support you and play to our strengths."
    },
    {
      "tag": "p",
      "html": "As we’ve grown, our personality and team culture has matured and taken form with increasing clarity. We’ve found new ways to tackle challenges and delve into our insights to think outside the box. Our methods have evolved over time but our ethos has stayed the same: each project is a collaboration with a portfolio-worthy piece of work at the end for both us and the client. Collaboration is the key to our distinct way of working, within our team and our client relationships. This is how we plan to keep moving forward on our journey, interweaving our distinct culture with everything that we do.<strong><br></strong>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46",
      "alt": "Kirsty checks social media during her lunch break",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=57e46554dbf9feb13fda3571488e344d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=a5bfb56355a3c047afa597cce5c13705 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5c3e2ef5adfbcb9f9268cfb6b07cac87 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=62555e7e7f38338f73976f1c1bbf8a2c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=76fb647c6b1051270f9f20eea03cb066 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=d25d40daa1367fb67f3caa0943046499 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=56726ed2753f9ff92c80928f499ee2a6 2000w"
    },
    {
      "tag": "h2",
      "html": "We provide value for our clients"
    },
    {
      "tag": "p",
      "html": "From start-ups to global organisations, every project is as important to us as it is to the person bringing us the brief. We aim for each piece of work to be worthy of showcasing to the world."
    },
    {
      "tag": "p",
      "html": "Designer fashion labels; healthcare governing bodies; award-winning skincare and cosmetics brands; national and international broadcasting and entertainment studios. We’ve worked with our fair share of household names. From retail to property investment, to interior design there’s not likely to be a sector we haven’t dipped our toes in. We’ve met challenging briefs from some of the most high-profile brands in the UK and beyond. We love to learn about different businesses, what they offer and how we can share it with people. It helps us to expand our creative perspective."
    },
    {
      "tag": "p",
      "html": "From our humble beginnings, we’ve certainly come a long way. But we’ve always had time for start-ups and smaller independent brands. After all, every international brand started somewhere, and even if your aim isn’t to go big, if you have a dream we have a mission."
    },
    {
      "tag": "p",
      "html": "Our focus is on working with the right people. People who are passionate about their business, brand, or project like we are. You don’t need a vision to work with us, but we do want to collaborate with you, to find out how we fit into your goals and take the journey with you. When we get a brief, we don’t just disappear until deadline day."
    },
    {
      "tag": "p",
      "html": "So where do we start? If your business is still in its infancy or needs a revamp we can build a brand around it. We’ll listen to you to get under the skin of your business, understand its personality and who your target customer is. This brand identity will shape how we design your website to speak to your audience."
    },
    {
      "tag": "p",
      "html": "When we create a website for a business, it’ll be with the help of our expert in-house <a href=\"https://madebyshape.co.uk/craft-cms/\">Craft CMS</a> or <a href=\"https://madebyshape.co.uk/shopify/\">Shopify developers</a>. Craft CMS takes away the restrictions and puts you in control of your projects. It’s your website, you shouldn’t be faced with boundaries. You can also talk to us about hosting so you can get on with what you do best without having to worry about the technical side of things."
    },
    {
      "tag": "p",
      "html": "Our powers don’t stop at creating beautiful websites, search engine optimisation will help you to outrank your competitors and get your website in front of your customers before your competitors."
    },
    {
      "tag": "p",
      "html": "No two projects are ever the same. What remains consistent is our honest advice and industry experience. When we work with you, expect direct consultation with experts trained in the digital industry. We listen to you and offer bespoke advice and solutions to your problems. There is no ‘one size fits all’ service here. We have taken start up brands to earning millions of pounds. And we’ve worked with global brands that need a facelift. Don’t be shy about enquiring with MadeByShape.<strong><br></strong>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=bdbe9e227043a2f4a5b81f60d2c400b6",
      "alt": "Mike laughs during a meeting in the shape studio",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=d4bbe700116aed41b13880ac1d63b924 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=03a6b0ba3c1cd30c13f04e702dcdb22b 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=75caee112a2a9d70d99ed67be8f15b2f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=d013afa25ef5843c683d3cb772cecd50 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=4e83eab0b21fb6da265d2432e321adb2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=a6b2e7e51a82f3aa876fd1394370a0b6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=f062b4efb15e49d0f4492c719dc190af 2000w"
    },
    {
      "tag": "h2",
      "html": "Our studio is a home from home"
    },
    {
      "tag": "p",
      "html": "Our brand and our culture is massively important. Our studio interior reflects us as people, as a business and how creative we are."
    },
    {
      "tag": "p",
      "html": "It’s scientifically proven that the interior design of an environment promotes creative thinking, innovation and productivity. Our office is designed by our team; when people get what they want from their office space, they want to come here every day."
    },
    {
      "tag": "p",
      "html": "We now reside 20 minutes from <a href=\"https://madebyshape.co.uk/web-design-blog/why-our-studio-just-outside-of-manchester-works-for-us/\">Manchester</a>, in a very convenient location, near 2 train stations, a motorway, and the east lancashire road."
    },
    {
      "tag": "p",
      "html": "Our clients are all over the world, but some are in the North West of England, and further afield that needs travel organising. If we were in Manchester, these local commutes would be much harder - getting out of Manchester in traffic sometimes takes 1 hour to do just that. If a meeting was needed at short notice, we are now in a much more convenient and flexible location. We also have an onsite free car parking available."
    },
    {
      "tag": "p",
      "html": "We believe a studio or work environment should reflect the nature of the business you run, and therefore support all of your personal needs."
    },
    {
      "tag": "p",
      "html": "Not only our staff use the space, but we also have clients and potential businessmen and women visiting our office frequently, making it even more important that our space is visually appealing and inviting. It’s a great opportunity to impress, reinforce our uniqueness and individual approach. We want to show how creative we are, but how we understand brands, direction, brand image, and also the comfort and purpose to our working environment."
    },
    {
      "tag": "p",
      "html": "The inspiration that our environment gives our team members. The lifestyle benefits it produces, including a quicker commute home to see their family, or a scenic bike ride through the countryside, is all on our doorstep."
    },
    {
      "tag": "p",
      "html": "Our environment. Our staff. Our culture. Our personality. For us, these things are all built on the same foundations. They are all impossible to separate. These have all defined our story to date, and they’ll be the basis of whatever comes next.<strong><br></strong>"
    },
    {
      "tag": "p",
      "html": "In the present day, the majority of our staff work from home and opt to use the studio as and when they like. It works great. Productivity is through the roof. But every now and then, we like to be together, to work, and to socialise. Like this <a href=\"https://madebyshape.co.uk/web-design-blog/our-workation-to-whalley-via-airbnb/\">workation trip</a> to Whalley via Airbnb."
    }
  ],
  "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe": [
    {
      "tag": "p",
      "html": "Last week the PHP project disclosed two critical security vulnerabilities, CVE-2026-109618 and CVE-2026-109619, nicknamed \"PHP2Shell\". Both are rated 9.2 out of 10 for severity and, in the worst case, could let an attacker run their own code on a web server without needing to log in. Because they sit in PHP itself, they affect almost every PHP website on the internet, including the ones we build and look after."
    },
    {
      "tag": "p",
      "html": "The short version: <strong>every site we host has been patched, and you don't need to do anything.</strong> Here's how it played out."
    },
    {
      "tag": "h2",
      "html": "The timeline"
    },
    {
      "tag": "p",
      "html": "All times are UTC on Wednesday 21 October unless stated."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>09:12</strong> – Before the full details were public, all file upload requests were blocked across every site we host as a precautionary first line of defence.",
        "<strong>14:00</strong> – The PHP project released its fixes in PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35.",
        "<strong>14:54</strong> – Our hosting infrastructure was prepared and ready to roll out patched builds as soon as the official PHP images landed.",
        "<strong>17:33</strong> – Patched PHP versions went live for all sites running PHP 8.2 and above.",
        "<strong>Friday 23 October</strong> – The fix was backported to all legacy PHP versions, meaning <strong>every site running PHP 7.4 or newer is now secure.</strong>"
      ]
    },
    {
      "tag": "p",
      "html": "Blocking multipart form submissions, the type of request used for file uploads, was a deliberate precaution. Early information pointed to these requests as a likely route for an attack, so switching them off closed that door while we waited for the official fix. It meant uploads and some forms were briefly unavailable, but it kept sites protected during the window before the patches were released. Once patched PHP versions were live, normal form submissions were restored."
    },
    {
      "tag": "p",
      "html": "We haven't seen any indication that any of our clients' sites were compromised."
    },
    {
      "tag": "h2",
      "html": "Do you need to do anything?"
    },
    {
      "tag": "p",
      "html": "No. If we host your site, the patches have already been applied."
    },
    {
      "tag": "p",
      "html": "That said, this is a good reminder of why staying on a supported version of PHP matters. PHP 8.1 and older no longer receive official security updates, and PHP 8.2 reaches end of life on 31 December 2026. Legacy sites were only covered this time because of a special backport, and that isn't something to rely on in future."
    },
    {
      "tag": "h2",
      "html": "Stay protected with Shape"
    },
    {
      "tag": "p",
      "html": "Vulnerabilities like this are a reminder that a website is never \"done\". If you'd rather not think about security at all, Shape Support keeps your site safe in the background with uptime monitoring, regular Craft CMS and plugin updates, security scans and backups. If you want more than security, <a href=\"https://madebyshape.co.uk/shape-support/\">Shape Support</a> adds a monthly retainer with priority support, so we can keep improving your site as well as protecting it. <a href=\"https://madebyshape.co.uk/contact/\">Get in touch</a> and we'll find the right fit for you."
    }
  ],
  "practical-ways-to-run-a-remote-first-creative-studio": [
    {
      "tag": "p",
      "html": "Running a creative studio from one central office used to be the norm."
    },
    {
      "tag": "p",
      "html": "Not anymore."
    },
    {
      "tag": "p",
      "html": "Designers. Video editors. Copywriters. Brand strategists. They're <a href=\"https://madebyshape.co.uk/web-design-blog/jo-edwards-working-from-home/\">working remotely</a> from apartments in Lisbon, cabins in Colorado, and coworking spaces in Bangkok. And the data proves it. In 2023, about 45.5 percent of workers in arts, design, entertainment, sports, and media occupations did work that could be performed from home."
    },
    {
      "tag": "p",
      "html": "But here's the problem:"
    },
    {
      "tag": "p",
      "html": "Running a remote-first creative studio is different than running one with an office. Challenges vary. Tools differ. Systems aren't universal."
    },
    {
      "tag": "p",
      "html": "Here's the playbook for operating a remote-first creative studio that actually produces work you'll love."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=92f21026cf88e83e7b46cd80eaa8be21",
      "alt": "Shape April 2022 HR 199",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=2b554ba126465f1efa8ecc248d0d06a0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=675f80a6dea83f5b153e6e09fce85c8d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=ff52739ba0b99487900e590cef4aac6a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=1efff0704aef9a6df3070f8a0b0c1c99 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=32e3f882c257010ac0b5617f8a529c8c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=e5ac06a3c344df51139e353139a82b19 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=133c753fd56c9759a0526cf656d9af94 2000w"
    },
    {
      "tag": "h2",
      "html": "Why Is It Important to Test Websites With Location in Mind?"
    },
    {
      "tag": "h4",
      "html": "<strong>Here's what you'll pick up:</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Why Remote-First Works for Creative Studios"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "How to Handle a Business Address Without an Office"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Building the Right Communication Stack"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Managing Creative Projects Remotely"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Protecting Culture Across Time Zones"
      ]
    },
    {
      "tag": "h3",
      "html": "Why Remote-First Works for Creative Studios"
    },
    {
      "tag": "p",
      "html": "Creative work is deep work."
    },
    {
      "tag": "p",
      "html": "Designers. Illustrators. Editors. Writers. They all require large blocks of uninterrupted time to produce their best work. Open-plan offices kill that."
    },
    {
      "tag": "p",
      "html": "Case in point, creatives are spearheading remote work. Creative and marketing leads with 44% of positions being offered hybrid or remote work, far above most industries."
    },
    {
      "tag": "p",
      "html": "Remote-first also gives your studio:"
    },
    {
      "tag": "ul",
      "items": [
        "Access to a global talent pool"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Lower overheads (no rent, no coffee bill)"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Happier team members with more flexibility"
      ]
    },
    {
      "tag": "p",
      "html": "Cool, huh? You can't just send an email to everyone telling them to \"work from home\". Magic. Systems."
    },
    {
      "tag": "h3",
      "html": "How to Handle a Business Address Without an Office"
    },
    {
      "tag": "p",
      "html": "Every studio needs a real business address."
    },
    {
      "tag": "p",
      "html": "You'll need it for:"
    },
    {
      "tag": "ul",
      "items": [
        "Client contracts"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Legal registration"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Invoicing and taxes"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Receiving physical mail from clients, suppliers, and banks"
      ]
    },
    {
      "tag": "p",
      "html": "The issue with remote-first: You don't have an office address to mail stuff to. And using your home address just doesn't feel right. It looks sketchy on contracts and violates your personal privacy."
    },
    {
      "tag": "p",
      "html": "That's where a <strong>mail scanning service</strong> comes in."
    },
    {
      "tag": "p",
      "html": "Essentially any legit mail scanning service will provide you with a physical street address that your business mail gets sent to. From there they scan each piece of mail so you can view it from your computer. You then have the option to forward, shred or archive each piece of mail right from your dashboard. It's super easy to <a href=\"https://ipostal1.com/\">get started</a> with a professional business address, and all your mail gets scanned and delivered to you digitally."
    },
    {
      "tag": "p",
      "html": "Why does this matter for a remote-first creative studio?"
    },
    {
      "tag": "ul",
      "items": [
        "Your team can work from anywhere"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Your clients see a professional business address"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "You never miss cheques, tax letters, or legal notices"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Your personal home address stays private"
      ]
    },
    {
      "tag": "p",
      "html": "Installing a mail scanning service is one of those little setup choices that pays off massively later."
    },
    {
      "tag": "h3",
      "html": "Building the Right Communication Stack"
    },
    {
      "tag": "p",
      "html": "Communication is where most remote studios fall apart."
    },
    {
      "tag": "p",
      "html": "Too many tools. Too many messages. Nobody knows where to look. Sound familiar?"
    },
    {
      "tag": "p",
      "html": "The fix is simple. You need three (and only three) communication channels:"
    },
    {
      "tag": "ol",
      "items": [
        "<strong>Real-time chat</strong> -- for quick questions and daily banter",
        "<strong>Async updates</strong> -- for status reports and project decisions",
        "<strong>Video calls</strong> -- for creative reviews and important meetings"
      ]
    },
    {
      "tag": "p",
      "html": "That's it. Anything more just creates noise."
    },
    {
      "tag": "p",
      "html": "<strong>Here's a stack that works well:</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Slack or Discord for daily chat"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Loom for async video updates and design walkthroughs"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Zoom or Google Meet for live calls and client presentations"
      ]
    },
    {
      "tag": "p",
      "html": "Rule numero uno? Not everything has to be a meeting. Creative reviews are often more effective done as a Loom video recorded by the designer for the rest of the team to watch and provide comments when they have availability."
    },
    {
      "tag": "p",
      "html": "This protects everyone's focus and keeps feedback flowing."
    },
    {
      "tag": "h3",
      "html": "Managing Creative Projects Remotely"
    },
    {
      "tag": "p",
      "html": "Creative projects are messy."
    },
    {
      "tag": "p",
      "html": "Deadlines change. Client notes arrive when they shouldn't. Documents go missing. In an office setting you can hop over to someone's desk to fix it. Remote? Not always possible."
    },
    {
      "tag": "p",
      "html": "That's why your <a href=\"https://madebyshape.co.uk/web-design-blog/how-to-securely-collaborate-on-digital-projects-with-remote-clients/\">project management</a> system has to do the heavy lifting."
    },
    {
      "tag": "p",
      "html": "<strong>The best remote creative studios use tools like:</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Notion or ClickUp for project boards and briefs"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Figma for collaborative design files"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Frame.io for video review and approval"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Google Drive or Dropbox for shared assets"
      ]
    },
    {
      "tag": "p",
      "html": "Centralize everything. Each project should have a hub page -- one place where the brief, assets, feedback and deadlines are housed."
    },
    {
      "tag": "p",
      "html": "If your team needs five tools to find the latest draft.... you're doing it wrong."
    },
    {
      "tag": "h3",
      "html": "Protecting Culture Across Time Zones"
    },
    {
      "tag": "p",
      "html": "Here's something most remote studios get wrong."
    },
    {
      "tag": "p",
      "html": "They believe culture is happy hours and team building activities. It's not. Culture is how your team treats each other when no one is watching. Which can be challenging when your team is across time zones."
    },
    {
      "tag": "p",
      "html": "The best part? You can create a powerful <a href=\"https://www.forbes.com/sites/rodgerdeanduncan/2023/04/12/remote-working-is-here-to-stay-so-build-a-reinforcing-culture/\">remote culture</a> without any awkwardness."
    },
    {
      "tag": "p",
      "html": "<strong>Try these:</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "Run a weekly \"show and tell\" where team members share work in progress"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Celebrate wins publicly in a dedicated Slack channel"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Give people real ownership of their projects"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Meet up in person once or twice a year if budget allows"
      ]
    },
    {
      "tag": "p",
      "html": "Also -- this is important -- respect people's timezones. Don't arrange 6am calls with your designer in Australia just because your team is starting the day in London. Alternate times or use async by default."
    },
    {
      "tag": "p",
      "html": "Trust is the currency of remote work. When trust is lost, it can be extremely difficult to regain."
    },
    {
      "tag": "h3",
      "html": "Onboarding Remote Talent The Right Way"
    },
    {
      "tag": "p",
      "html": "Bad onboarding kills great hires."
    },
    {
      "tag": "p",
      "html": "You take weeks finding that perfect designer or copywriter, then you drop them into chaos without any system. They struggle. They leave. You start over."
    },
    {
      "tag": "p",
      "html": "Don't do that."
    },
    {
      "tag": "p",
      "html": "<strong>A solid onboarding process includes:</strong>"
    },
    {
      "tag": "ul",
      "items": [
        "A written welcome doc with your studio's values, tools, and processes"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Access to every tool from day one"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "A dedicated buddy for their first month"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Clear expectations about hours, deadlines, and communication"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "A first project that's small enough to succeed at"
      ]
    },
    {
      "tag": "p",
      "html": "The first 30 days will determine how your new remote hire thinks of your studio for years to come. Make them count."
    },
    {
      "tag": "h3",
      "html": "Bringing It All Together"
    },
    {
      "tag": "p",
      "html": "Running a remote-first creative studio takes real work."
    },
    {
      "tag": "p",
      "html": "You have to be deliberate with how you manage mail, communication, projects, culture, and onboarding. There are shortcuts, but not for what matters. Lets recap real quick:"
    },
    {
      "tag": "ul",
      "items": [
        "Sort out a proper business address with a mail scanning service"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Keep your communication stack simple (three tools, no more)"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Give every project a single home base"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Build culture through trust and respect for time zones"
      ]
    },
    {
      "tag": "ul",
      "items": [
        "Nail onboarding for every new hire"
      ]
    },
    {
      "tag": "p",
      "html": "Do these things and your distributed studio will outperform most colocated teams. It's not magic. It's just smart systems, executed religiously."
    },
    {
      "tag": "p",
      "html": "So... which one will you fix first?"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9",
      "alt": "Shape April 2022 HR 193",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=b30bc71569534a467c37da91f15b34c4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=3c99b029b956b917f32d4d9b45cca969 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=00f97f281f5e81e47b3a05f0452f2085 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=cc0067f08d998a8373255dcb156e4fb6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=44f71c964877144835874594d2a98057 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=13401284f061cae78b7dc71455165606 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=a6956969c9ceabeb4611cce06ea1a18b 2000w"
    },
    {
      "tag": "h2",
      "html": "Geographical Differences: User Experience Across the Regions"
    },
    {
      "tag": "p",
      "html": "Users visiting a Web resource want an instant response to all pages. But the user experience varies significantly by location due to technical and cultural factors. Developers will need to account for these quirks in making a truly quality product."
    },
    {
      "tag": "h3",
      "html": "Network infrastructure"
    },
    {
      "tag": "p",
      "html": "This signal delay can be observed due to the physical separation between the server and the end device. However, when data needs to pass through thousands of miles of sea cables, even the latest servers cannot overcome the limitations of physics."
    },
    {
      "tag": "p",
      "html": "Not to mention, mobile internet speeds are far from uniform across different locations and mobile device conditions. For example, the <a href=\"https://www.speedtest.net/global-index\">average mobile internet speed</a> in the UAE (as of May 2026) is 642.86 Mbps, whereas that in Bolivia is merely 15.96 Mbps."
    },
    {
      "tag": "p",
      "html": "This is a big deal for specialists as it translates to two big things:"
    },
    {
      "tag": "ul",
      "items": [
        "It can take a lot longer for a site to load in South America than in the Middle East.",
        "There are lots of graphics and large scripts, as well as many third-party widgets that need optimising for slow 3G or 4G connections."
      ]
    },
    {
      "tag": "h3",
      "html": "Quirks in the interface and localisation"
    },
    {
      "tag": "p",
      "html": "True adaptation is not just a translation of a text into a target language; it is a translation specifically tailored for a particular market. Word length, writing direction, and punctuation and spacing requirements vary from language to language."
    },
    {
      "tag": "p",
      "html": "Let's see some of the primary headaches that come up during the localisation process:"
    },
    {
      "tag": "ul",
      "items": [
        "The <strong>length of words</strong> might increase by 30–40% when translating from English to German. This means that buttons can become malformed, and long text can overflow the spaces allocated for a button.",
        "For Arabic or Hebrew, the entire interface must be mirrored (<strong>right-to-left (RTL)</strong> scripts). This applies to the location of menus, icons, pictures and text input."
      ]
    },
    {
      "tag": "p",
      "html": "That's why it is essential to keep testing websites regularly. Of course, professional teams don't write code; they are required to test websites constantly under real conditions in the region, with particular consideration of the local way of doing things."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=8c08dbcc35cce5edfc2362b137da43f4",
      "alt": "Shape April 2022 HR 32",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=accae28fa1c972560ffc0624b27bf46d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=d96f6f56759b471bda2c24ef379b5bf0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=9d2e1d8c201bd01eae6e953c4e9ce9b5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=48a068937a9768363176d611bf679f61 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=1c4dc07d45f51f1e4a50a61746a26099 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=42969d6ce43be15f419c034f5e803467 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=c0624cd6d073cb90e860631922d47eb9 2000w"
    },
    {
      "tag": "h2",
      "html": "The Main Website Testing Tools for International Projects"
    },
    {
      "tag": "p",
      "html": "To enter the global market successfully, developers must have tools that have been tested. Any modern web development workflow consists of essential phases, such as code speed and compatibility checks. Teams test websites through the use of cloud platforms, automated scripts, local servers and specialist extensions."
    },
    {
      "tag": "h3",
      "html": "Cross-browser analysis with cloud platforms"
    },
    {
      "tag": "p",
      "html": "It's not possible to manually test how pages perform across hundreds of operating systems. Specialist tools are there for that purpose, creating virtual machines in the cloud."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>BrowserStack:</strong> Provides you access to real mobile gadgets and desktop computers.",
        "<strong>Sauce Labs:</strong> An automated testing platform for rapid testing."
      ]
    },
    {
      "tag": "p",
      "html": "A <a href=\"https://testgrid.io/blog/software-testing-statistics/\">TestGrid</a> report forecasts that the automated testing industry will reach $57.73 billion globally by 2026. That popularity results from the high level of automation typical in today's IT firms."
    },
    {
      "tag": "h3",
      "html": "SOCKS5 proxies for exact localisation"
    },
    {
      "tag": "p",
      "html": "In many cases, the regular cloud service will provide you with access to a site from a large data centre in Europe or the United States. But real shoppers have a different perspective on content. To reproduce genuine connection conditions, pros use <a href=\"https://proxy-seller.com/\">SOCKS5 proxies</a>."
    },
    {
      "tag": "p",
      "html": "This protocol passes network packets through unchanged, without adding extra information to the request headers. This helps experts understand the interface from the perspective of someone in a particular country. Testing like this ensures high performance for viewers worldwide."
    },
    {
      "tag": "h3",
      "html": "Evaluating load speed"
    },
    {
      "tag": "p",
      "html": "This is one of the factors that directly influence your ranking on search engines. Developers use:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>WebPageTest:</strong> A good tool that conducts tests from real-world locations and provides detailed graphs of resources being loaded.",
        "<strong>Google PageSpeed Insights:</strong> A service to analyse mobile and desktop page versions on key technical quality indicators."
      ]
    },
    {
      "tag": "p",
      "html": "A design that feels welcoming to all visitors will require careful attention to detail, starting in the mock‑up phase. Specialists use <a href=\"https://madebyshape.co.uk/web-design/\">UX/UI design</a> to create an adaptable structure that is easy to adapt to any language variant."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=bc21c3c1996f8027d0a893ce33b98d3e",
      "alt": "Shape April 2022 HR 91",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=8606b55c04aca72f5664b7bd29844c51 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=4dc96c69226eadd45e489691df2c0d34 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=26d3980c1f4a3fca292d43fc32189ab6 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=a0b55baaaff5614c411c413a72b9cd20 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=8c6d590e2aafe11c67a0aa7d6e579023 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=5306b334099d8c316560d12ce6d44e6a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=1f5b00aac4091cb0637d0ea491520641 2000w"
    },
    {
      "tag": "h2",
      "html": "Ways Web Development Teams Test Websites Across Regions"
    },
    {
      "tag": "p",
      "html": "The closer the day of the launch approaches, the more pressure builds within the team. A clear action plan organises the work, assuring a high-quality end product. Here’s a step‑by‑step checklist that web developers use to test websites properly before a release onto international markets."
    },
    {
      "tag": "h3",
      "html": "Step 1. Website performance optimisation"
    },
    {
      "tag": "p",
      "html": "The website's loading speed is directly impacting user satisfaction and search engine rankings. At this point, you should:"
    },
    {
      "tag": "ol",
      "items": [
        "Track Time To First Byte (TTFB). It displays the server's response times for people in various countries.",
        "Optimise images for compression and enable image caching. This helps with faster page loading on slower devices.",
        "Monitor the performance of your Content Delivery Network (CDN). Verify that static files are being downloaded from the server closest to the user.",
        "Utilise development and testing tools to emulate a quickened web connection. This demonstrates what the site will look like on a 3G connection."
      ]
    },
    {
      "tag": "h3",
      "html": "Step 2. Testing websites on different devices and across browsers"
    },
    {
      "tag": "p",
      "html": "Your interface should be attractive on all displays. For this to occur, do the following:"
    },
    {
      "tag": "ol",
      "items": [
        "Run cross‑browser testing. Be sure to check the code in Chrome, Safari, Edge and Firefox.",
        "Test the display of elements on mobile devices, such as tablets and phones.",
        "Be sure that interactive elements react appropriately to touches. Menus should open and close smoothly, and buttons should be easy to press with a finger.",
        "Review feedback questionnaires. They have to get accurate data from any device."
      ]
    },
    {
      "tag": "h3",
      "html": "Step 3. Checking regional content via a SOCKS5 proxy"
    },
    {
      "tag": "p",
      "html": "Routine emulators are inadequate for accurately determining the user's experience in a specific country. Now connect to proxy servers:"
    },
    {
      "tag": "ol",
      "items": [
        "Install a SOCKS5 proxy in the country you want it to be in. This will convert your virtual IP address to a real IP address for the region you require.",
        "Test auto language switching and currency display.",
        "Ensure that the region formats are accurate. Be aware of how phone numbers, addresses, post codes, and dates are presented.",
        "See what some local banners and legal notices look like."
      ]
    },
    {
      "tag": "h3",
      "html": "Step 4. Local integration and website quality assurance"
    },
    {
      "tag": "p",
      "html": "Most resources around the world operate via third parties and act in different ways in various regions of the world:"
    },
    {
      "tag": "ol",
      "items": [
        "Examine payment methods. The payment methods available in their country should be displayed to the users.",
        "Examine the features of interactive maps and chat widgets.",
        "Assess the speed of third-party fonts downloading from local server(s).",
        "Conduct a final load test to ensure that international website performance doesn't disappoint."
      ]
    },
    {
      "tag": "h3",
      "html": "Comparing different tests"
    },
    {
      "tag": "p",
      "html": "Each method has its technical features and expenses. Compare them with the following criteria to decide which is the best solution for your project."
    },
    {
      "tag": "table",
      "html": "<table><tbody><tr><td>Method</td><td>What it tests</td><td>Advantages</td><td>Limitations</td></tr><tr><td>Browser emulators (DevTools)</td><td>Rendering speed, design responsiveness</td><td>Fast start, zero cost</td><td>Artificial metrics, no real‑world ping</td></tr><tr><td>SOCKS5 proxies</td><td>Content localisation, regional pricing</td><td>Genuine regional response</td><td>Needs configuration, extra software</td></tr><tr><td>Cloud platforms (e.g. BrowserStack)</td><td>Cross‑browser compatibility, OS behaviour</td><td>Wide device selection, automation</td><td>Paid subscription, dependence on cloud stability</td></tr><tr><td>Real physical devices</td><td>Physical interaction, interface behaviour</td><td>Maximum precision, real‑world conditions</td><td>High cost, tricky logistics</td></tr></tbody></table>"
    },
    {
      "tag": "p",
      "html": "Teams combine various approaches at various phases of development. To test websites daily, the fast built‑in emulators do the job."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=a60542975980d03221bcb5dde2121f9f",
      "alt": "Shape May 2022 HR 36",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=3e486f710a3acb44672144e988f2d743 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=567908d531c0769905a5a350fc9e4417 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=f7a77f49d8b0dd254465646e6f1dec57 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=c9aeeb44746780f376b1ff7aa3aef28c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=ec371aad23fc4c0ce5fc351cb1e3720a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=4f4e5ef4704b098677cb44b7b9741400 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=230a062360f723e2a88e7d67795d2c21 2000w"
    },
    {
      "tag": "h2",
      "html": "Closure: How to Create Secure Global Products"
    },
    {
      "tag": "p",
      "html": "When setting up a website for an international audience, attention to technical detail is of paramount importance. Many factors directly impact the result, including local network delays, font rendering quirks, regional data formats, and mobile device specifics. A team that understands how to thoroughly test websites throughout their development will ensure they catch crucial mistakes at release."
    },
    {
      "tag": "p",
      "html": "It's important to use multiple checking techniques when creating a successful project. Quick analysis works right in the browser for quick and common code fixes. Always use clean SOCKS5 proxies and cloud platforms before going to market. This way, you can ensure your interface functions without issues globally."
    },
    {
      "tag": "h3",
      "html": "Helpful web development tips"
    },
    {
      "tag": "p",
      "html": "Here are a few common techniques for efficient testing of websites:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Use automation to make the basic tests.</strong> Establish regular monitoring for key areas. This allows issues to be identified before users discover them.",
        "<strong>Review your 3rd party services.</strong> Payment systems, interactive maps, live chats, and analytics scripts must be effective worldwide.",
        "<strong>Optimise your assets.</strong> Always resize images suitably and set up your content delivery network (CDN).",
        "<strong>Study user behaviour.</strong> Examine error messages and monitor the behaviour of the interface on a mobile device. Professional <a href=\"https://madebyshape.co.uk/branding/\">branding</a> experts can be of great help to improve engagement."
      ]
    },
    {
      "tag": "p",
      "html": "With careful planning and the right tools, you can create a product that appeals to users in any country."
    }
  ],
  "proven-strategies-to-stay-on-top-of-google-search-rankings": [
    {
      "tag": "p",
      "html": "Search engine optimization continues to evolve as search engines become more sophisticated in how they evaluate websites and rank content. Achieving and maintaining high rankings is no longer about relying on simple keyword placement or outdated optimization tactics. Instead, modern SEO focuses on creating valuable content, providing exceptional user experiences, and building long-term authority within a particular industry or subject."
    },
    {
      "tag": "p",
      "html": "Businesses and website owners who want to remain visible in search results must recognize that SEO is an ongoing process rather than a one-time project. Search engine algorithms change regularly, often introducing new ways of evaluating content quality, technical performance, and user engagement."
    },
    {
      "tag": "h2",
      "html": "Prioritize Content Depth Over Keyword Density"
    },
    {
      "tag": "p",
      "html": "Creating detailed content forms the core of any sustainable online strategy. Search algorithms now evaluate how deeply a page answers a visitor query. Thin pages that rely on keyword repetition no longer perform well."
    },
    {
      "tag": "p",
      "html": "A well-rounded strategy relies on clear structure, useful information, and authentic authority. Working with an experienced <a href=\"https://adamberryseo.co.uk/\">SEO consultant</a> helps businesses refine their approach and adapt quickly to major algorithm shifts. Keeping content accurate and engaging builds trust with both visitors and search engines."
    },
    {
      "tag": "p",
      "html": "Search engines aim to serve pages that solve problems quickly. Content must provide direct answers without unnecessary filler."
    },
    {
      "tag": "h2",
      "html": "Understand Topical Authority and Content Coverage"
    },
    {
      "tag": "p",
      "html": "Modern search engines increasingly evaluate websites based on their overall expertise within a subject rather than the strength of individual articles alone. This concept, commonly referred to as topical authority, reflects how comprehensively a website covers an area of knowledge. Instead of publishing isolated articles on unrelated topics, successful websites build networks of interconnected content that demonstrate expertise across an entire subject."
    },
    {
      "tag": "p",
      "html": "Developing topical authority begins with identifying the primary themes relevant to a business or industry. Each major topic should be supported by a comprehensive pillar page that introduces the subject and links naturally to more detailed articles exploring specific questions or subtopics. This structure creates a logical content hierarchy that benefits both readers and <a href=\"https://www.theguardian.com/technology/2016/jan/15/how-to-use-search-like-a-pro-10-tips-and-tricks-for-google-and-beyond\">search engines</a>."
    },
    {
      "tag": "h2",
      "html": "Create Content That Matches Search Intent"
    },
    {
      "tag": "p",
      "html": "Understanding search intent has become one of the most important aspects of <a href=\"https://www.business.com/articles/how-to-build-small-business-seo-strategy/\">successful SEO</a>. Every search query reflects a specific objective, and search engines strive to present pages that satisfy that objective as efficiently as possible. Creating excellent content is only effective when it aligns with what users actually expect to find."
    },
    {
      "tag": "p",
      "html": "Someone searching for information about improving page speed is likely looking for educational content that explains techniques, tools, and best practices. By contrast, a person searching for website hosting services may already be prepared to purchase a solution. These two users require entirely different types of pages despite both operating within the same general industry."
    },
    {
      "tag": "p",
      "html": "Informational searches benefit from detailed explanations, clear examples, practical recommendations, and logical organization that makes complex ideas easier to understand. Visitors should be able to find answers quickly while also discovering additional information that expands their understanding of the topic."
    },
    {
      "tag": "h2",
      "html": "Refine Meta Titles and Description Snippets"
    },
    {
      "tag": "p",
      "html": "Meta titles and descriptions remain an important part of every SEO strategy because they are often the first interaction a user has with a webpage. Before visitors read an article or explore a website, they usually see its title and description in the search results. These small pieces of text help determine whether someone clicks on a page or chooses a competing result instead."
    },
    {
      "tag": "p",
      "html": "An effective meta title should clearly describe the content while remaining concise enough to display properly in search results. Although search engines may rewrite titles in certain situations, providing a well-crafted title gives them a strong starting point. Titles should naturally incorporate the primary keyword without <a href=\"https://www.psychologytoday.com/us/blog/passion/202205/talkaholism-what-it-is-and-how-to-deal-with-it\">sounding repetitive</a> or forced. They should also communicate the page's value immediately, giving users a compelling reason to visit the site."
    },
    {
      "tag": "p",
      "html": "Meta descriptions support the title by providing a brief summary of what readers can expect. While descriptions do not directly influence rankings, they play an important role in improving click-through rates."
    },
    {
      "tag": "h2",
      "html": "Balance AI Automation with Human Expertise"
    },
    {
      "tag": "p",
      "html": "Artificial intelligence has transformed content creation by making research, outlining, and drafting considerably faster than in previous years. Businesses can now produce content more efficiently while covering a broader range of topics. However, relying entirely on automated writing without careful review presents significant risks."
    },
    {
      "tag": "p",
      "html": "Search engines are primarily concerned with the quality and usefulness of content rather than how it was produced. AI-generated articles that contain repetitive language, factual inaccuracies, or generic advice are unlikely to perform well over the long term. By contrast, <a href=\"https://www.ibm.com/think/insights/ai-generated-content\">AI-assisted content</a> that is thoroughly reviewed and enhanced by knowledgeable editors can provide significant value to readers."
    },
    {
      "tag": "p",
      "html": "Human expertise adds elements that automated systems cannot easily replicate. Practical experience, industry-specific knowledge, original opinions, and personal insights all contribute to stronger content. Editors also verify facts, improve clarity, eliminate awkward phrasing, and ensure that articles accurately represent a brand's voice."
    },
    {
      "tag": "h2",
      "html": "Monitor Core Algorithm Updates"
    },
    {
      "tag": "p",
      "html": "Search engines continuously refine their algorithms to improve the quality of search results. These updates range from small daily adjustments to major core updates that can significantly influence rankings across entire industries. While individual ranking factors remain confidential, broad trends often emerge that help website owners understand the direction search engines are moving."
    },
    {
      "tag": "p",
      "html": "Many recent updates have emphasized content quality, user experience, expertise, trustworthiness, and relevance. Websites that consistently publish helpful, accurate information tend to perform better than those relying on outdated optimization tactics or low-quality content. This reflects a broader shift toward rewarding websites that genuinely serve their audiences."
    },
    {
      "tag": "p",
      "html": "Monitoring algorithm updates allows businesses to identify potential issues before they become long-term problems. Sudden changes in rankings or organic traffic should encourage careful analysis rather than immediate reaction. It is important to examine which pages gained or lost visibility and determine whether technical issues, outdated information, or changing user expectations may have contributed."
    },
    {
      "tag": "h2",
      "html": "Build a Strong Internal Navigation Network"
    },
    {
      "tag": "p",
      "html": "Internal linking is one of the most effective yet frequently overlooked aspects of SEO. Every internal link helps users discover additional content while guiding search engine crawlers through the structure of a website. A thoughtful linking strategy improves navigation, distributes authority between pages, and strengthens topical relevance."
    },
    {
      "tag": "p",
      "html": "When readers finish one article, they often have additional questions related to the same subject. Internal links provide natural pathways to other useful resources, encouraging visitors to remain on the website longer. This improves the overall user experience while increasing opportunities for engagement and conversions."
    },
    {
      "tag": "p",
      "html": "Anchor text should clearly describe the destination page without appearing repetitive or overly optimized. Descriptive language helps readers understand what they will find after clicking while providing additional context for search engines. Links should always appear naturally within the surrounding content and contribute to the reader's journey rather than interrupting it."
    },
    {
      "tag": "h2",
      "html": "Maintain Freshness on Evergreen Content"
    },
    {
      "tag": "p",
      "html": "Publishing new content is essential for maintaining an active website, but updating existing content is equally valuable. Evergreen articles often continue attracting traffic for months or even years after publication, provided they remain accurate and relevant. Allowing valuable resources to become outdated can gradually reduce their visibility in search results."
    },
    {
      "tag": "p",
      "html": "Refreshing existing content demonstrates that a website continues to provide reliable information. Updating statistics, replacing broken links, expanding sections with new research, and incorporating recent developments all improve the value of an article without requiring an entirely new publication."
    },
    {
      "tag": "p",
      "html": "Search engines recognize these updates as indicators that content is being maintained responsibly. Readers also benefit from current information, particularly in industries where technology, regulations, or best practices change frequently. A well-maintained article often outperforms a newer but less comprehensive alternative because it combines established authority with updated insights."
    },
    {
      "tag": "h2",
      "html": "Master User Engagement Signals"
    },
    {
      "tag": "p",
      "html": "User engagement provides valuable insight into how effectively a webpage serves its audience. Although search engines use a wide variety of ranking signals, positive engagement often reflects content that successfully meets user expectations."
    },
    {
      "tag": "p",
      "html": "Visitors who remain on a page for longer periods, explore additional resources, and interact with a website demonstrate satisfaction with their experience. While no single engagement metric determines rankings, collectively they help indicate whether content provides meaningful value."
    },
    {
      "tag": "p",
      "html": "Improving engagement begins with readability. Well-organized articles featuring descriptive headings, concise paragraphs, and logical progression make information easier to understand. Large blocks of uninterrupted text can discourage readers, while thoughtful formatting encourages them to continue reading."
    },
    {
      "tag": "p",
      "html": "Visual presentation also influences engagement. High-quality images, charts, illustrations, and videos can clarify complex concepts while making pages more appealing. Fast-loading media ensures these visual elements enhance the experience without negatively affecting performance."
    },
    {
      "tag": "h2",
      "html": "Optimize for Voice Search and Conversational Queries"
    },
    {
      "tag": "p",
      "html": "Voice search continues to influence how people interact with search engines, particularly on smartphones and smart home devices. Instead of typing short phrases, users often ask complete questions using natural language. As search engines become better at understanding conversational queries, content should reflect the way people actually speak rather than focusing solely on traditional keyword phrases."
    },
    {
      "tag": "p",
      "html": "Creating content that answers specific questions clearly and directly improves the chances of appearing in featured snippets and voice search results. Including natural language throughout an article, using descriptive headings, and providing concise answers to common questions helps search engines understand the relevance of a page."
    },
    {
      "tag": "p",
      "html": "While voice search does not require a separate SEO strategy, writing with conversational language and user intent in mind strengthens overall visibility across multiple search formats."
    },
    {
      "tag": "h2",
      "html": "Leverage Structured Data for Better Search Visibility"
    },
    {
      "tag": "p",
      "html": "Structured data, also known as schema markup, helps search engines understand the content of a webpage more accurately. By providing additional context about articles, products, reviews, events, and other types of content, structured data increases the likelihood of earning enhanced search results such as rich snippets."
    },
    {
      "tag": "p",
      "html": "Although structured data is not a direct ranking factor, it can improve click-through rates by making search listings more informative and visually appealing. Rich results often display additional details such as ratings, publication dates, pricing, or frequently asked questions, helping users make informed decisions before clicking."
    },
    {
      "tag": "p",
      "html": "Implementing the appropriate schema markup for each page also supports better indexing and enables search engines to categorize content more effectively. As search technology continues to evolve, structured data remains an important component of a comprehensive technical SEO strategy."
    },
    {
      "tag": "h2",
      "html": "Strengthen Local SEO for Greater Regional Visibility"
    },
    {
      "tag": "p",
      "html": "For businesses that serve specific geographic areas, local SEO is an essential part of a successful digital marketing strategy. Search engines increasingly prioritize location-based results, making it important for businesses to optimize their online presence for nearby customers. A well-maintained business profile, consistent contact information across directories, and location-specific content all contribute to stronger local visibility."
    },
    {
      "tag": "p",
      "html": "Creating dedicated landing pages for different service areas can help attract users searching for businesses in those locations. Customer reviews also play a valuable role in local SEO by building trust and demonstrating credibility."
    },
    {
      "tag": "p",
      "html": "Responding to reviews, whether positive or negative, shows that a business values customer feedback and actively engages with its audience. By strengthening local optimization efforts, businesses can improve their chances of appearing in map results and local search listings."
    },
    {
      "tag": "h2",
      "html": "Improve Crawlability and Indexation"
    },
    {
      "tag": "p",
      "html": "Creating excellent content is only beneficial if search engines can discover and index it properly. Crawlability refers to how easily search engine bots navigate a website, while indexation determines whether those pages appear in search results. A website with crawl errors, broken links, or blocked resources may struggle to achieve its full ranking potential regardless of content quality."
    },
    {
      "tag": "p",
      "html": "Maintaining a clear site structure, submitting updated XML sitemaps, and monitoring indexing reports through webmaster tools help ensure important pages remain accessible. It is equally important to remove outdated pages, repair broken links, and avoid unnecessary duplicate content that can confuse search engines."
    },
    {
      "tag": "p",
      "html": "Regular technical maintenance allows crawlers to move efficiently throughout the site, improving overall visibility and ensuring that new content is indexed as quickly as possible."
    },
    {
      "tag": "h2",
      "html": "Analyze Competitor Strategies to Identify Opportunities"
    },
    {
      "tag": "p",
      "html": "Successful SEO is not only about improving your own website but also about understanding what competing websites are doing well. Analyzing competitors provides valuable insights into content gaps, keyword opportunities, backlink profiles, and user experience improvements that can strengthen your own strategy."
    },
    {
      "tag": "p",
      "html": "Examining high-ranking competitors helps identify topics that consistently attract traffic, the depth of information they provide, and the types of content their audiences engage with most frequently."
    },
    {
      "tag": "p",
      "html": "This research should not be used to copy existing material but rather to discover opportunities for creating more comprehensive, accurate, and valuable resources. Continuously monitoring competitors also helps businesses stay informed about changing industry trends and adapt their content strategy before significant shifts occur in search rankings."
    },
    {
      "tag": "p",
      "html": "Staying at the top of search rankings requires ongoing optimization rather than a single effort. Focus on technical health, clear content organization, and genuine user value. Consistent monitoring and strategic adjustments keep search visibility strong month after month."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=be5b83f26d0e4e400587360b87c64961",
      "alt": "The team discuss the days task in the MadeByShape studio",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=8838732183b16d1931196a352e84dd24 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=c49ad64b1686dc9b5365c76458dffb58 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=69dd43c1a3adce26aa90d1816699a7ab 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=8b0fecf2be03d20daaef247dd67c303a 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=352191fc935c7a95093a943b542fca61 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=bde53a000667d03fc8817541b8918bad 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=cb315b88e46858c0cc4d889161a4d3a0 2000w"
    }
  ],
  "selling-off-plan-online-is-a-branding-job-not-a-listings-job": [
    {
      "tag": "p",
      "html": "Nobody can walk round a flat that doesn’t exist yet."
    },
    {
      "tag": "p",
      "html": "They can’t open the cupboards. They can’t stand on the balcony at six in the evening and check where the sun goes. They can’t hear the road."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=6ab3f8b8d00c4f9f2555b71ae6c5738b",
      "alt": "Burj Khalifa Dubai skyline",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=e445a53f26712db8d764e817320f13af 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=fade6e1247806ff56cface33c3c5cebb 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=910a8a8129a9379644ecf7d66b1ef05d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=c4b8073fd2e891d8c7bed20548bcd2af 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=dc15c64f5753358cd6bc99e982272cbe 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=5bbd9ee2673c927ea2d22b4665c285aa 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=626942b5424f203c308dc2e495524192 2000w"
    },
    {
      "tag": "p",
      "html": "So when someone buys off plan, what are they actually buying?"
    },
    {
      "tag": "p",
      "html": "A floor plan, a payment schedule and a promise. Online, the only thing holding that promise together is the brand behind it."
    },
    {
      "tag": "p",
      "html": "That’s where a lot of off-plan websites go wrong. They’re built like property portals. A grid of renders, a price, a “Register Interest” button, job done."
    },
    {
      "tag": "p",
      "html": "It’s a listings job dressed up as a website. We think it should be a branding job. Here’s why."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=413242a15409e97628668f2bea21a5c9",
      "alt": "Shape April 2022 HR 82",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=63eae5b8502d3a8c38c2cddce49b3eae 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=31fdfbf240bc7c62877a59ccee6f384f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=7cef2fa1ae5f4c972269e8671d960aa1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=f9fe41af7462a886b651ae9285293385 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=cc372841beecfcd638d66d8c8cbe8fcd 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=57969738a63d1daa4ae019de1eb32167 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=f9aeac37bbe5594e42546b1ec4565288 2000w"
    },
    {
      "tag": "h2",
      "html": "The Market Is Huge, and It’s Crowded"
    },
    {
      "tag": "p",
      "html": "Off-plan isn’t a niche anymore, and Dubai is the obvious example. According to the<a href=\"https://mediaoffice.ae/en/news/2026/january/12-01/dubais-real-estate-market-records-new-historic-milestone\"> Dubai Media Office</a>, the emirate recorded over 270,000 real estate transactions worth AED 917 billion in 2025. Close to 130,000 new investors entered the market in the same year."
    },
    {
      "tag": "p",
      "html": "That’s a lot of first-time buyers. Many live abroad. Plenty will sign before they ever see the site in person."
    },
    {
      "tag": "p",
      "html": "For them, the website is the show home."
    },
    {
      "tag": "p",
      "html": "And that show home gets very little time to do its work. A well-known study from Carleton University found people judge a web page’s visual appeal in<a href=\"https://doi.org/10.1080/01449290500330448\"> about 50 milliseconds</a>. Those snap verdicts held up when people were given longer to look, too."
    },
    {
      "tag": "p",
      "html": "Fifty milliseconds isn’t long enough to read a price. It’s just about long enough to decide whether you trust someone."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=9c2728518492c741a4bbbc4084c4c66c",
      "alt": "Shape April 2022 HR 58",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=b1396f493ea6511a32b183345e3aa2b5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=25a01ce9e5bb74729d475bc8dd364bb3 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=ae52f5e41b5230879023b0a993c6bf09 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=fe3c5e032767019099f120edf144ce4d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=61e46a6fc96460620cb75595bff6e6ce 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=9a2b259900af998ec5f4df23c1a378e6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=777942a3839dba1aa2f0485a3288707f 2000w"
    },
    {
      "tag": "h2",
      "html": "Off Plan Apartments Are Bought on Belief, Not Bricks"
    },
    {
      "tag": "p",
      "html": "With a resale home, the building does the selling. With off-plan apartments, the developer has to."
    },
    {
      "tag": "p",
      "html": "Every render, every line of copy and every page transition becomes evidence for or against one question. Will these people actually deliver what they’re showing me?"
    },
    {
      "tag": "p",
      "html": "A listing can’t answer that. A brand can."
    },
    {
      "tag": "p",
      "html": "Look at how Binghatti presents its<a href=\"https://www.binghatti.com/en/projects\"> new off-plan projects in Dubai</a>. The Binghatti projects, off-plan apartments and branded towers alike, are sorted into tiers (Branded Luxury, Luxury and Premium) rather than poured into one endless grid. Names like Skyflame, Starfall and Burj Binghatti Jacob &amp; Co Residences read like a collection, not a stock list. And the sharp, sculpted facades make each tower recognisable as a Binghatti before you’ve read a word."
    },
    {
      "tag": "p",
      "html": "It isn’t the only developer playing this game. Emaar sells whole districts as a way of life, with Downtown Dubai and Dubai Hills built around a story first. DAMAC borrows the glamour of fashion houses for its branded towers. Sobha Realty makes a selling point of building almost everything in-house."
    },
    {
      "tag": "p",
      "html": "Different strategies, same lesson. Buyers remember a point of view. They forget a spreadsheet."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9",
      "alt": "Shape April 2022 HR 193",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=b30bc71569534a467c37da91f15b34c4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=3c99b029b956b917f32d4d9b45cca969 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=00f97f281f5e81e47b3a05f0452f2085 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=cc0067f08d998a8373255dcb156e4fb6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=44f71c964877144835874594d2a98057 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=13401284f061cae78b7dc71455165606 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=a6956969c9ceabeb4611cce06ea1a18b 2000w"
    },
    {
      "tag": "h2",
      "html": "The Listings Mindset, Spotted in the Wild"
    },
    {
      "tag": "p",
      "html": "Quick test. If your off-plan site does most of these, it was built as a listing:"
    },
    {
      "tag": "ul",
      "items": [
        "Every development page is the same template with different renders swapped in",
        "The tagline could belong to any developer in the city",
        "Payment plans live in a PDF that’s a pain to open on a phone",
        "The only call to action is a form that wants a phone number straight away",
        "Nothing explains who is building it, or what they’ve finished before"
      ]
    },
    {
      "tag": "p",
      "html": "None of these will break a website. They just make it forgettable."
    },
    {
      "tag": "p",
      "html": "In a crowded market, forgettable is expensive."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=cf596dceb8f235083246a812b6053464",
      "alt": "Shape April 2022 HR 6",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=df1bf7d882258828f88d669ce754b4c6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=c3e80f42ab0688dee5357b20a04c6f63 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=f4ffea7d77f0138181263fe711b5a60f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=8e627011f9d652f3960c879302864b9b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=ab67d72edbd087a28e4a26d358daa2ed 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=4707d1408c8e53a3d3d9dec371dddb63 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-6.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142678&s=3429bac19680dbd89ed4368c73ba57c3 2000w"
    },
    {
      "tag": "h2",
      "html": "What a Brand-Led Off Plan Site Does Differently"
    },
    {
      "tag": "h4",
      "html": "It Designs the Reassurance"
    },
    {
      "tag": "p",
      "html": "Off-plan buyers worry about one thing more than any other: their money."
    },
    {
      "tag": "p",
      "html": "In Dubai, the<a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\"> escrow law</a> means any developer selling units off plan has to apply to the Land Department for a dedicated escrow account. Buyers’ payments go into that account, not straight into the developer’s pocket."
    },
    {
      "tag": "p",
      "html": "That’s a genuinely reassuring fact. Yet most sites tuck it away at the bottom of an FAQ."
    },
    {
      "tag": "p",
      "html": "A brand-led site treats it like a headline. It gets proper typography, a clear explanation and a place on every project page. Reassurance is a design job too."
    },
    {
      "tag": "h4",
      "html": "It’s Honest About the Renders"
    },
    {
      "tag": "p",
      "html": "CGI is the off plan seller’s best friend and biggest risk."
    },
    {
      "tag": "p",
      "html": "In the UK, the<a href=\"https://www.asa.org.uk/advice-online/property-new-build-and-off-plan-homes.html\"> ASA’s guidance</a> allows off-plan ads to show images with optional upgrades. The catch? A note saying the upgrades cost extra has to sit beside the image, and it has to be as prominent as the price."
    },
    {
      "tag": "p",
      "html": "That’s a legal point, but it’s also a brand one. A render that over-promises wins the click and loses the buyer at handover. A brand that’s upfront about what’s “shown with upgrades” wins both."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=6e7f4c2666259254ee6b3cb5856ba8e7",
      "alt": "Shape April 2022 HR 30",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=37152820696a39f5f812090c3c503a2a 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=008c30cd1da83b2c58e2a401d2b1ebd4 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=a82928b13edd868983fa899d38d50d31 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=7a3c7223d17f5a93df76f30a85cd81bf 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=9a7ac45ca95cab83144b739a04df7444 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=86efe333cbca172dccb6bd05c0af9873 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=f933f6ff7e3aa4a7e7d79ad37edd3035 2000w"
    },
    {
      "tag": "h2",
      "html": "It Gives Every Development Its Own Voice, in One Family"
    },
    {
      "tag": "p",
      "html": "Each project needs a personality. A waterfront tower shouldn’t sound like a family community near the schools."
    },
    {
      "tag": "p",
      "html": "But they should all sound like they come from the same house. That consistency is what turns one sale into a second one, and a buyer into a referral."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=1745897c2c384ce66ed29df9355e7b59",
      "alt": "Shape April 2022 HR 53",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=434de364af8726479b4f73ed2e0efa1e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=38280ea189ecc2e8458e9492f201ad32 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=7024a9c6b07473c6d6940e85a793bf5e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=9b435c09009c1361672c74953821cdcb 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=6a9d7554c826cfe33abb434727d0fccd 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=78c108369dc0cf548650ef23a1923e29 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=eb55f43ffd1e8ff53c987b24b49b4071 2000w"
    },
    {
      "tag": "h2",
      "html": "It Shows Progress, Not Just Promises"
    },
    {
      "tag": "p",
      "html": "Construction updates. Real site photography. Drone footage of the frame going up. Handover dates that were actually met."
    },
    {
      "tag": "p",
      "html": "For an off-plan brand, a track record is the strongest content it owns. It’s the closest thing to letting a buyer walk round."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=45b06c4d8e5190497820e32b05c50666",
      "alt": "Shape April 2022 HR 77",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=f881f23864e60709089107826ee4e355 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=1661edae059b91910194c52afe10f69e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=772272e6a5d312abd22446025f3d2334 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=5dd24144d0cb31657e86f33cd64e8f8e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=dea96d010700341e7c719b558334eb41 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=7e183a5cc2949f834a693c34c5e76d03 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=7fa3f56f75b4acd0a334935a022bca8b 2000w"
    },
    {
      "tag": "h2",
      "html": "So Where Do Listings Fit?"
    },
    {
      "tag": "p",
      "html": "We’re not saying ditch the property portals. They’re brilliant at reach, and a lot of buyers start their search there."
    },
    {
      "tag": "p",
      "html": "The trick is knowing what each channel is for. Listings help people find you. Your brand is why they choose you."
    },
    {
      "tag": "p",
      "html": "Let the portals do the discovery. Let your own site do the convincing. If both look and sound like the same company, the handover between them feels seamless."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=25a3502e3a39e26f4d3e7e3eb4ef234c",
      "alt": "Shape April 2022 HR 201",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=665929dcc5d883e98117b26c00282124 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=57e12355838f665cd93c79e8528d491d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=5d25efc50eda91c6c4c26b7712d7db7d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=393c1d86ad7205fe7d3376fe3f558d3c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=b47ccae063cfffb4b055f18d3d11bcb1 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=ec9455389e54d0a7f8ed2770fce033f9 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=56a52379cf0e904103527f04d9009d02 2000w"
    },
    {
      "tag": "h2",
      "html": "Sum Up"
    },
    {
      "tag": "p",
      "html": "Off-plan is a strange product. You’re selling something that doesn’t exist yet, often to someone who has never set foot in the city."
    },
    {
      "tag": "p",
      "html": "Specs and prices matter, but every developer has them. What’s different is how much a buyer believes you."
    },
    {
      "tag": "p",
      "html": "That belief is built by brand. A clear identity, honest visuals, reassurance that’s designed rather than buried, and visible proof that you finish what you start."
    },
    {
      "tag": "p",
      "html": "Get those right and the listings will take care of themselves."
    }
  ],
  "shape-wrapped-2026-a-year-at-madebyshape": [
    {
      "tag": "p",
      "html": "Inspired by <a href=\"https://www.spotify.com/uk/wrapped/\">Spotify Wrapped</a>, we thought we'd jump on the bandwagon this year and have a go at creating our own version. It’s our way of celebrating our year at <a href=\"https://madebyshape.co.uk/\">MadeByShape</a>, in the form of an interactive website designed and built by our very own team."
    },
    {
      "tag": "p",
      "html": "Introducing <a href=\"https://2026.madebyshape.co.uk/\">Shape Wrapped 2026</a>."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/shape-wrapped-_LONG.mp4"
    },
    {
      "tag": "h2",
      "html": "Why Spotify Wrapped Is a Masterclass in Branding and Audience Engagement"
    },
    {
      "tag": "p",
      "html": "Every year, we all look forward to the release of <a href=\"https://www.spotify.com/uk/wrapped/?utm_source=chatgpt.com\">Spotify Wrapped</a>. We get to find out how many hours we've spent listening to music, who our number one artist of the year is, and have all our guilty pleasures laid bare for everyone to see (if you're brave enough to share it on <a href=\"https://www.instagram.com/madebyshape\">socials</a>, that is) 👀."
    },
    {
      "tag": "p",
      "html": "People love it! Within minutes of Spotify Wrapped being released, the WhatsApp group chats are going off, Instagram stories are full of people's top artists and we're asking each other at work who made it into our top five. Even people who don't use Spotify want to get involved in the conversation."
    },
    {
      "tag": "p",
      "html": "But what's really cool about Spotify Wrapped is how it makes people feel. It's essentially a collection of data (which usually screams boring), yet Spotify has managed to turn it into something millions of people genuinely look forward to every year."
    },
    {
      "tag": "p",
      "html": "There's something quite nostalgic about it too. You might see a song pop up and be taken back to a holiday you went on six months ago. Or you might be questioning how on earth you managed to listen to the same song 300 times without realising. It's a little reminder of what your life looked like that year."
    },
    {
      "tag": "p",
      "html": "And from a branding perspective, we really rate what Spotify has achieved here. They've created something that people actively want to be a part of. They don't need to ask people to share it because we're all quite happily doing their marketing for them. How many brands can say that?"
    },
    {
      "tag": "p",
      "html": "It’s an absolute masterclass in how design, storytelling and personalisation can come together and build an emotional connection between a brand and its audience. So that's exactly what inspired us to create our own little version of it."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=6755abc6d3788795b2c9a5dd6cf8b40a",
      "alt": "Spotify wrapped display",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=9b14e325d0671fa41f5a8cd001ae55bd 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=35bf45315547d496ab5f8c177badc3f6 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=3c9fa7d0bbed7a9932ce4d7f8e6496d5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=776beeefcda91e5d9699515735e307cd 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=15485ee7ad9102ca614543f9f9e9f318 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=64b8f17b286aa0f3aab4e0af26dd4967 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/spotify-wrapped-display.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737248&s=f34eddcf75099260d63e1294948b5fa0 2000w"
    },
    {
      "tag": "p",
      "html": "<strong>Image source</strong>: <a href=\"https://newsroom.spotify.com/media-kit/2026-wrapped-media-kit/\">newsroom.spotify.com</a>"
    },
    {
      "tag": "h2",
      "html": "Our Year in Web Design, Branding and Digital Projects"
    },
    {
      "tag": "p",
      "html": "We've worked on over 40 <a href=\"https://madebyshape.co.uk/work/\">projects</a> with clients all over the world this year, across <a href=\"https://madebyshape.co.uk/branding/\">branding</a>, <a href=\"https://madebyshape.co.uk/web-design/\">web design</a>, <a href=\"https://madebyshape.co.uk/web-development/\">development</a>, <a href=\"https://madebyshape.co.uk/content-writing/\">content</a> and <a href=\"https://madebyshape.co.uk/search-engine-optimisation-manchester/\">SEO</a>. We've welcomed some lovely new clients, continued working with familiar faces and produced some work we're super proud of."
    },
    {
      "tag": "p",
      "html": "But there's a lot more that goes into a year at Shape than the work you see in our portfolio and we thought it'd be quite funny to give you an insight into that side of things too."
    },
    {
      "tag": "p",
      "html": "Between us, we've sent 122,525 <a href=\"https://slack.com/\">Slack</a> messages this year (how many of those were actually work-related is another question), consumed a ridiculous amount of coffee and spent far too much time discussing what we're having for lunch. So, naturally, we decided these were all things you definitely needed to know <a href=\"https://madebyshape.co.uk/about/\">about us</a>."
    },
    {
      "tag": "p",
      "html": "We've even put together our very own <a href=\"https://open.spotify.com/playlist/4p6smqlE73lMBaUUQTgn16?si=GLa-36JSQa2ugPdzIkifvA\">Shape Spotify playlist</a> of our most-loved tracks in the studio, which is probably a fairly accurate representation of how different we all are as people."
    },
    {
      "tag": "p",
      "html": "Trust us, even we were surprised by some of the stats! 😂When you're in the <a href=\"https://madebyshape.co.uk/web-design-blog/a-peek-into-madebyshapes-environment/\">Shape studio</a> or WFH,  you don't really think about all the little things that make up your year but seeing it all together made us notice just how much we've packed into the last 12 months, both professionally and socially 👶💒🥂🎶."
    },
    {
      "tag": "p",
      "html": "There are some useful facts, some completely useless facts and some that literally no one asked for. But look, we've gone to the effort of finding them out, so the very least you can do is just take a look and have a nosey 😝."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/SW-behind.mp4"
    },
    {
      "tag": "h2",
      "html": "Behind the Scenes of Our Agency and Team Culture"
    },
    {
      "tag": "p",
      "html": "As much as we love shouting about the work we've done for our clients, Shape wouldn't be <a href=\"https://madebyshape.co.uk/web-design-blog/meet-madebyshape-a-web-design-branding-agency-in-manchester/\">Shape</a> without <a href=\"https://madebyshape.co.uk/meet-the-team/\">the people behind it</a> 😌. So we wanted to dedicate a little bit of our Wrapped to what we've all been up to outside of work too."
    },
    {
      "tag": "p",
      "html": "We're a pretty close team considering we spend the majority of our time working remotely. We know what's going on in each other's lives; we share the big news (and the less significant news like what food <a href=\"https://madebyshape.co.uk/about/nick-kingan/\">Nick’s</a> MIL has prepared for him for the week) on Slack 😂."
    },
    {
      "tag": "p",
      "html": "We’re genuinely buzzin’ for each other when good things happen and this year, there’s been SO much to celebrate!! You don't necessarily need to sit next to someone five days a week to build that sort of relationship."
    },
    {
      "tag": "p",
      "html": "We've had weddings, engagements, babies, new houses and, for others, successfully securing tickets to Glastonbury was up there with their biggest achievements of the year lol.  Guess you could say we're all at <strong>very</strong> different stages of our lives! We've also had social nights out as a way of getting the team together in person."
    },
    {
      "tag": "p",
      "html": "We spend a lot of time begging our clients to show more personality on their websites, so it only seems right that we do the same with our own. We take the work we do seriously, but we're also just a bunch of people with our own lives, who get on really well and enjoy working together."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=485a667436a230fbbdd33ea5f942e49c",
      "alt": "IMG 1843",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=6d5ce5d264b043109523f9f7f6f89c83 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=63d9a0862aeb5723065b53ad00047c6b 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=4c6a2440a6cd0fbcc6e7e55eff940fa9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=5036e8dbe59e80e00b41ed59dccaca34 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=6de7647059e1126463adfe0ad6ce643b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=42fe291ce1cd77968c42b1033d5460b9 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=04ed4feab902a8387ade0493d62ae0ba 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=34a9a0f8045c8e32ccfccef84c76a59f",
      "alt": "IMG 1845",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=f216172ec337daca18f2ad3bb5767d47 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=dbcf04f23931fb3d0efaa2eb072d8b6d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=4be104cb54addeb434aae25532689376 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=a2c81ee029199b0dff463eb50b9597cc 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=8b97e5f5a6c4d5700d308aaec4b36ffc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=d72ac0271ec8f1e60362f0b12ed1e04b 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=f3df1c9d6ea9530de210750edcf8897a 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=36a7ba39500a4b75ac5305e99d6c6b5d",
      "alt": "IMG 1864",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=6420f3cde540994e1e3b186b93d1489c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=98c245b86e68b3f5c332435f1d021962 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=9302be2706828b47b6e70bfd9e960bb6 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=396cad881a056e8d38725a25b3300638 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=4b4297c7aa634b223d986373e995b759 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=e10c98f7afe441fb30b0e5dd8579d1a4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=582524e8104eab7cda4bf5a22a660164 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=7b2c8d84f935ed9fc7b3184ba1dc0bac",
      "alt": "IMG 1827",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=4dc30541ba00b37e611cfdfefc23abb3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=4e7c81f1515dde85de96c7008b2ed68d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=a4fe68e61903acb0e6a4e6f44a9c9e09 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=4d1779aa7598411f268434ea2e762c42 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=42237396f358bb92f42de88eb5111d30 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=d2ad4c97971308b2e0c8145e0f6d586a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=9cbb76a4757b3e9fd4e5c17d914c1708 2000w"
    },
    {
      "tag": "h2",
      "html": "Designing and Developing Our Own Interactive Website"
    },
    {
      "tag": "p",
      "html": "When you're a busy web design and <a href=\"https://madebyshape.co.uk/web-design-blog/best-branding-agencies-in-manchester/\">branding agency,</a> it's very easy to put your own brand on the back burner. You're so focused on doing great work for your clients that finding the time to do something for yourselves isn't always a #1 priority. We're guilty of this too 🙄."
    },
    {
      "tag": "p",
      "html": "Shape Wrapped was our opportunity to give a little bit back to our own brand. Just a chance to experiment and give people a snippet of what goes on here."
    },
    {
      "tag": "p",
      "html": "A lot of work has gone into this project, so a special shoutout to <a href=\"https://madebyshape.co.uk/about/tom-pickering/\">Tom</a> and <a href=\"https://madebyshape.co.uk/about/ella-dawson/\">Ella</a>, who really made this happen. Proper grafters 💪."
    },
    {
      "tag": "p",
      "html": "What we love about this project is that there's a little bit of everyone in it. We've all shared bits of our personal lives and as for pretty much everything we do at Shape, we all bring something different to the table. We wanted that to come across in the website. It wouldn't be a true reflection of our year without a contribution from everyone."
    },
    {
      "tag": "p",
      "html": "We're really proud of this one, and we hope you have as much fun exploring it as we did putting it together. There are a few surprises dotted throughout the website but we're not going to tell you where they are. You'll have to find them yourselves 👀."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/SW-footer.mp4"
    },
    {
      "tag": "p",
      "html": "So HAVE FUN, enjoy <a href=\"https://2026.madebyshape.co.uk/\">Shape Wrapped 2026</a> and <a href=\"https://madebyshape.co.uk/contact/\">let us know what you think</a>."
    },
    {
      "tag": "p",
      "html": "If after getting to know us a little better, you're dying to work with us in 2027, <a href=\"https://madebyshape.co.uk/project-planner/\">get those enquiries in</a>! We'd love to see your project feature in next year's Shape Wrapped!"
    }
  ],
  "testing-shopify-currency-switching-from-toronto-and-sydney": [
    {
      "tag": "p",
      "html": "Your Shopify store is set up for Canada and Australia. Shopify Markets is on, local currencies are ticked, the country selector sits neatly in the footer. Job done?"
    },
    {
      "tag": "p",
      "html": "Not quite. The only way to know what a shopper in Toronto or Sydney actually sees is to visit the store as one of them. From your desk in Manchester, you can’t. Your IP says UK, so Shopify shows you pounds, and every assumption you make from there is a guess."
    },
    {
      "tag": "p",
      "html": "This is a walkthrough of how to stop guessing. Two pretend shoppers, two cities, one afternoon of testing."
    },
    {
      "tag": "h2",
      "html": "Meet Priya and Liam"
    },
    {
      "tag": "p",
      "html": "Priya is in Toronto. She lands on your product page from an Instagram ad, expects to see Canadian dollars, and wants the number at checkout to match the number she saw on the product page.<a href=\"https://www150.statcan.gc.ca/n1/daily-quotidien/210622/dq210622b-eng.htm\"> Three quarters</a> of Canadians bought goods online in 2020, and more than two thirds of them ran into some kind of problem while ordering. Priya has little patience left for a store that gets the basics wrong."
    },
    {
      "tag": "p",
      "html": "Liam is in Sydney. Online shopping is now<a href=\"https://www.abs.gov.au/AUSSTATS/abs@.nsf/allprimarymainfeatures/31D62CDCA9A25C49CA258522000EFACC\"> 12.7% of retail</a> turnover in Australia, so Liam buys from overseas stores often enough to spot an unconverted price in a second. If he sees USD or GBP, he assumes customs charges are coming and closes the tab."
    },
    {
      "tag": "p",
      "html": "Both of them should see a store that looks local from the first pixel. Your job is to prove it does."
    },
    {
      "tag": "h2",
      "html": "Borrowing a local connection with residential proxies"
    },
    {
      "tag": "p",
      "html": "Shopify works out where a visitor is from their IP address. So to see the store the way Priya sees it, your browser has to arrive from a Canadian IP. Not a data centre in Montreal, either. Shopify, Cloudflare and most fraud filters can tell the difference between a server and a household, and some will behave differently for each."
    },
    {
      "tag": "p",
      "html": "That is the whole reason residential proxies exist. You route your traffic through a<a href=\"https://soax.com/proxies/residential\"> real home connection</a> in the city you want to test, and the store treats you as a local shopper. Pick Toronto, load the homepage, and the currency you get is the one Priya gets. Switch to Sydney, reload in a fresh private window, and you’re Liam."
    },
    {
      "tag": "p",
      "html": "Two practical notes before you start."
    },
    {
      "tag": "p",
      "html": "First, use a private window and clear it between cities. Shopify stores your market choice in a cookie, so if you test Toronto and then jump to Sydney without clearing, you’ll still see Canadian dollars and wrongly conclude the detection is broken."
    },
    {
      "tag": "p",
      "html": "Second, test on mobile too. Set the proxy on your phone or use the browser’s device emulation. The footer selector that is obvious on desktop often ends up buried under three taps on a small screen."
    },
    {
      "tag": "h2",
      "html": "What to check, screen by screen"
    },
    {
      "tag": "p",
      "html": "Work through the store in the order a shopper would. Don’t skip to checkout."
    },
    {
      "tag": "p",
      "html": "Homepage. Did the currency switch on arrival, or did you get a popup asking to confirm? Either is fine, as long as it happened. If you’re on pounds, the market isn’t matched to the country, and that is the first thing to fix."
    },
    {
      "tag": "p",
      "html": "Product page. Look at the price endings. Shopify converts prices by multiplying your base price by the exchange rate, adding its conversion fee, and then applying rounding if you’ve turned it on. The<a href=\"https://help.shopify.com/en/manual/markets/pricing/exchange-rates\"> Shopify help docs</a> walk through the maths, but the short version is that a tidy £29 can land as CA$52.37 unless rounding is active. Priya won’t trust a price that looks like a calculator spat it out."
    },
    {
      "tag": "p",
      "html": "Cart. Add two items and change a quantity. The totals should stay in local currency and the subtotal should add up. Discount codes are worth a go here too, because a fixed-amount code set in pounds can behave oddly once converted."
    },
    {
      "tag": "p",
      "html": "Checkout. This is where most stores quietly fail. Local currency at checkout only works if Shopify Payments is your primary gateway. With another provider, the storefront shows dollars but the customer is charged in your store currency, and their bank adds a fee on top. Liam sees AU79ontheproductpageandAU84 on his statement, and he remembers that."
    },
    {
      "tag": "p",
      "html": "Shipping and tax. Enter a Toronto postcode, then a Sydney one. Check the shipping options are the ones you set for each market and that tax is shown the way local shoppers expect, inclusive for Australia and added on for Canada."
    },
    {
      "tag": "h2",
      "html": "Three things that trip stores up"
    },
    {
      "tag": "p",
      "html": "The currency itself is rarely the bug. It’s the edges around it."
    },
    {
      "tag": "p",
      "html": "Hidden costs at the last step. Baymard’s research puts<a href=\"https://baymard.com/lists/cart-abandonment-rate\"> unexpected extra costs</a> at the top of the list of checkout abandonment reasons, cited by close to half of shoppers who weren’t just browsing. A currency that changes between cart and checkout is exactly that kind of surprise."
    },
    {
      "tag": "p",
      "html": "Mixed signals. Priya is in Toronto but shipping a gift to a friend in Vancouver. Fine. Priya is in Toronto but shipping to Melbourne? Shopify will switch her to the Australian market at checkout based on the shipping address, and the price will jump. Decide whether that is the behaviour you want, and if it is, make sure the change is clearly explained rather than silent."
    },
    {
      "tag": "p",
      "html": "Search engines seeing the wrong version. Google crawls mostly<a href=\"https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages\"> from US IPs</a>, so if your Canadian pricing only appears based on location detection, Google may never see it. Shopify Markets handles this with separate subfolders and hreflang tags, but only if you have them switched on. Check that /en-ca/ and /en-au/ exist and load correctly from a UK connection as well as a local one."
    },
    {
      "tag": "h2",
      "html": "Make it a habit, not a launch task"
    },
    {
      "tag": "p",
      "html": "Exchange rates move every day. Shopify updates themes. Your payments setup changes when you add a new provider. Any one of those can break something that worked in April."
    },
    {
      "tag": "p",
      "html": "Pick a day each month and run the Priya and Liam routine again. Twenty minutes with a local connection in each city, the five screens above, and a quick note of anything that looks off. It is far cheaper than finding out from a one-star review that Australian shoppers have been paying in pounds since June."
    },
    {
      "tag": "p",
      "html": "And if you’re building a new store rather than patching one, get the markets set up properly from the start. Our<a href=\"https://madebyshape.co.uk/shopify/\"> Shopify</a> team can help with that, and we’re always happy to<a href=\"https://madebyshape.co.uk/contact/\"> have a chat</a> about where your international checkout is leaking."
    }
  ],
  "the-best-ai-tools-for-launching-a-new-business": [
    {
      "tag": "p",
      "html": "Imagine you want to create a business from scratch. You only have an idea but do not have a single design element, not even the brand logo. Of course, you could spend days and hours working with different designers and creating the whole visual identity of your brand. On the other hand, you could use modern AI tools and save many hours and nerves on the design creation."
    },
    {
      "tag": "p",
      "html": "These tools are quite easy to work with; you simply add details of your brand and wait until they provide you with high-quality and unique designs. What’s even more interesting, you can edit those designs easily and turn all your ideas into reality."
    },
    {
      "tag": "p",
      "html": "Want to learn more about these tools? Keep reading this article to get acquainted with the best tools along with their top qualities."
    },
    {
      "tag": "h2",
      "html": "How Did We Identify the Best Design Platform?"
    },
    {
      "tag": "p",
      "html": "To elaborate on our ranking, we would like to mention what aspects we mostly paid attention to while testing the tools."
    },
    {
      "tag": "p",
      "html": "Firstly, we tested all the tools by creating logos for the same travel brand called “Silver Travel,” and if there was an opportunity to add any keywords, we added “Travel Agency”."
    },
    {
      "tag": "p",
      "html": "Afterwards, we paid attention to the following criteria:"
    },
    {
      "tag": "p",
      "html": "- Is the tool fast to create with?<br>- Does it provide a quality result?<br>- Is customisation easy and diverse?<br>- Is the design unique and impressive?"
    },
    {
      "tag": "p",
      "html": "Now, bearing this in mind, let’s move to testing the tools and learning more about their key advantages."
    },
    {
      "tag": "h2",
      "html": "Quick Overview of Top Design Tools"
    },
    {
      "tag": "table",
      "html": "<table><thead><tr><th>Platform</th><th>Trustpilot Score</th><th>Design Suite</th><th>Free Tier</th><th>Best For</th></tr></thead><tbody><tr><td>Design.com</td><td>4.7</td><td>50+ design and branding tools for creating websites, business cards, digital business cards, social media posts and stories, presentations, QR codes, flyers, posters, letterheads, menus, and more.</td><td>Yes, no watermark</td><td>Non-designers and people looking for high-quality designs across all industries</td></tr><tr><td>Adobe Express</td><td>4.6</td><td>All-in-one design app for logos, social posts, videos, flyers, presentations, PDFs and more, with drag-and-drop editing, Adobe Fonts, Adobe Stock assets, and Firefly-powered AI features</td><td>Yes, no credit card required</td><td>Founders who want to generate and shuffle free logo concepts, then customize in a full editor</td></tr><tr><td>BrandCrowd</td><td>4.8</td><td>50+ branding tools to create logos, business cards, websites, presentations, social media posts, letterheads, posters, flyers, etc.</td><td>Yes</td><td>Users wanting access to a wide range of logo templates and advanced AI integration</td></tr><tr><td>Logopony</td><td>3.1</td><td>Logos, business cards, social media kits, banners, and flyers</td><td>Free to try</td><td>Small business owners and startups</td></tr><tr><td>FreeLogoDesign</td><td>2.3</td><td>Business cards, logos, email signatures, and brand guidelines</td><td>Limited</td><td>Startups and beginners</td></tr><tr><td>Brandmark.io</td><td>2.6</td><td>Social media graphics, business cards, logos, and a one-page website</td><td>Free preview</td><td>Solo creators and small businesses</td></tr></tbody></table>"
    },
    {
      "tag": "h2",
      "html": "Top 5 AI Tools for Launching a Business"
    },
    {
      "tag": "p",
      "html": "Design.com"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.design.com/\">Design.com</a> takes first place in our list with the help of its advanced AI integration, thousands of design templates, and advanced customisation. The tool offers high-quality designs and is extremely easy to use, even for those who do not have any design background."
    },
    {
      "tag": "p",
      "html": "Let’s view some of the best aspects the tool offers."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=efaacfd800cc3bee5ad4e7dfe51352c0",
      "alt": "Design com",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=4a0bc34a59865672e3d31f2511b0048b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=3a2629302d4319e541a4cf2ee55344a8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=5e754c2d08e8d498e3e2f7a4d244ee4c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=e07a9ec8f7e06ac8cdea7d0b6d76979f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=2f987d5c74ea80952f47b672d0491663 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=4faab698fb8a987339f70184c6e0d635 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/design.com.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565610&s=fa7bae9c754f3e50c41b0f0ce72bb469 2000w"
    },
    {
      "tag": "ul",
      "items": [
        "Design.com provides the world’s largest library of logos with over 500K logo templates and over 1 million general design templates.",
        "You get 100% ownership of your logo and extended licensing, giving customers exclusive use of logos.",
        "The tool has over 750 fonts, 525+ of which are exclusive.",
        "There are 32K custom vector shapes that help you experiment with the design.",
        "There is a special voting poll that you can share with your team, discuss the design, and provide feedback.",
        "There is an advanced AI integration, including an AI logo generator, AI website builder, AI business cards, AI flyers, AI posters, AI presentations, AI business name generator, and AI background remover.",
        "You can get your logo printed on different objects like mugs, cups, business cards, T-shirts, etc."
      ]
    },
    {
      "tag": "h3",
      "html": "Our Test and Feedback"
    },
    {
      "tag": "p",
      "html": "For testing and evaluating the tool, we first started by entering the business name"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=f9da0fe87ce45fae3ee41fae102e5858",
      "alt": "Silver travel test",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=d414ce2e8882cc5c7df669087f8a0787 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=245cf851fc5b0f1e88e2326b445591ea 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=3022ddb70e5195318231e22d2080353a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=6b1e521af2eab1c39702e4f6bfe8f9c6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=cda5772c7577dce8a6d8995eb475f02d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=ec129080236f3314d64f5c79eedf43d1 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/silver-travel-test.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565728&s=0f6c558ecb531f0d3d5d63faafc984ed 2000w"
    },
    {
      "tag": "p",
      "html": "The results appeared immediately without making us wait long."
    },
    {
      "tag": "p",
      "html": "The first and most essential part that is worth mentioning is the availability of hundreds of templates to choose from. There were a variety of choices, and the good point is that all of them were for the mentioned field."
    },
    {
      "tag": "p",
      "html": "Otherwise, it could be very difficult to create a logo that will immediately remind customers of the brand and its main goal."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=86db6bc8959d130e3441baffe70a7b66",
      "alt": "Screenshot 2026 08 24 at 11 03 14",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=1ef07375d1fde1559c382442ee59fae1 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=180183058ac2f6ee8fe277812020712d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=a9b60933b78ea9876c616686f78b6c2d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=5cb3f3342c18605081acc44aedd2b77d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=6c40c0a941eb4ddf26727cc78f1a41b2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=0d38b4d8a511c8221481fec3eeffb2ae 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.03.14.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565807&s=c2953552d4b2a0e84cb0a28311a40d4c 2000w"
    },
    {
      "tag": "p",
      "html": "The logos were high-quality, and all of them had unique colouring and elements. Interesting details added nuances to the logos and made them even more unique."
    },
    {
      "tag": "p",
      "html": "The professional quality helped us understand that it is not simply an AI-generated logo, but that professional designers were involved in the logo creation process."
    },
    {
      "tag": "p",
      "html": "Now let’s move to the customisation section."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=241c1847a5b7b3f747d3ec670803b378",
      "alt": "Screenshot 2026 08 24 at 11 04 15",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=dfcc966709f46fee8f0146056f28d650 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=ec43f8743c6b677059a97e79358d8bc1 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=2e8b6594478e4ac43e5f4f7cb02cccc4 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=cffda75d84f1c178460db780a17659e3 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=0b5a23ffa909c0d103b05e2a8c86b255 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=35b0f294ceb164938a42d3b6aeff1bea 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.04.15.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787565867&s=b7cbe18240bef4f40b404cbd2d633639 2000w"
    },
    {
      "tag": "p",
      "html": "Customisation of the logos was easy enough. All we had to do was choose the elements we liked, and we saw them immediately appear on the canvas. This is perfect for people without design experience."
    },
    {
      "tag": "p",
      "html": "We could change the font, layout, background, colours, shapes, and even add animations to our logo. Another essential option was the AI editing feature, since you can provide all of the changes you want to make to the AI, and it will give you the result in a matter of seconds. This is a great option for receiving the most personalised result without putting much effort."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "Design.com deserves to take the first place in our list with the help of its advanced AI integration and numerous design options to choose from. The tool is extremely easy to use and has a high-level customisation section that helps to edit the logo to achieve the closest result to the one you are aiming for."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=6eb0ba66c19fcb4221662bf8ce0a4757",
      "alt": "Adobe Express Logo 500x281",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=3b183fcb6e3cdb044bf07c969f5811c3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=abfc500cfd19d765eaf8672310ca2b5d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=db3afb6baa8a18f8341673bae9795647 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=1559c6b5b650dfea9d8df6c98f89c0ed 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=8f927103865f0dd3e63eb74e90d6e447 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=24e810fa2882b4a8f115f131780bf2c6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Adobe-Express-Logo-500x281.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1790866106&s=e60221819b9163b36b9a4f2f74518ee7 2000w"
    },
    {
      "tag": "h2",
      "html": "Adobe Express"
    },
    {
      "tag": "p",
      "html": "Adobe Express offers a free <a href=\"https://www.adobe.com/express/create/logo\">logo maker</a> that turns a brand name into a batch of ready-to-edit"
    },
    {
      "tag": "p",
      "html": "logo concepts — a strong starting point for founders who want to explore directions fast without"
    },
    {
      "tag": "p",
      "html": "any design experience."
    },
    {
      "tag": "ul",
      "items": [
        "Enter your business name and optional slogan, choose an industry and style, pick a free icon, and the tool generates a set of logo designs to choose from.",
        "Not quite right? Shuffle and regenerate for new results, or open any concept in the editor to change the layout, colours, icons, and type.",
        "Thousands of free Adobe Fonts with curated recommendations, plus free icons and Adobe Stock design assets you can drag and drop in.",
        "Download free as high-quality PNG, JPG, or PDF, add animation and export an MP4 version, and save the finished mark to your Brand Kit to reuse across future designs."
      ]
    },
    {
      "tag": "h3",
      "html": "Our Test and Feedback"
    },
    {
      "tag": "p",
      "html": "Getting started took nothing more than a business name. After choosing a style and icon, Express generated a spread of on industry concepts, and regenerating gave a fresh set to scroll through — handy for landing on a direction before fine-tuning."
    },
    {
      "tag": "p",
      "html": "Moving a chosen logo into the editor was straightforward, with easy control over fonts, colours, and layout, and the option to animate it for social or web."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "Adobe Express is a strong pick for founders who want to generate and shuffle through logo options for free, then refine the winner in a genuinely capable editor — all while keeping brand assets in one place for whatever they make next."
    },
    {
      "tag": "h2",
      "html": "BrandCrowd"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.brandcrowd.com/\">BrandCrowd</a> is another AI-powered all-in-one design suite that offers advanced AI integration for easy brand design creation. It is easy to use and perfect for those who are looking for quality designs and a variety of choices."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=cb07452e4d6896aa5c3851034d008cc2",
      "alt": "Screenshot 2026 08 24 at 11 12 08",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=c83ff237368674991e6f78c9dd9e0dec 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=62360d2babfb6147a5735ee9ce22c454 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=67efa8ea1f06359c26d770f4ac345d4b 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=8c882f98222f48fd8d7a868e81b38546 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=8d05260de94212c50a805b3440fab95e 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=a9439c4bc6a63c9fc9afaab4392e97e8 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.12.08.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566338&s=2e4b27e1d4a8cd5bdb409498c7cbcab9 2000w"
    },
    {
      "tag": "ul",
      "items": [
        "Over 380K logo design templates and 1 million+ overall design templates.",
        "Advanced AI integration, including an AI logo generator, an AI business name generator, and AI background remover.",
        "Download your designs in SVG, EPS, and PDF vector formats; PNG and JPG raster files; GIF and MP4 animated files; and files with a transparent background.",
        "You can quickly and easily register a domain name with your logo.",
        "24/7 email and chat support for all customers.",
        "You can create a list of your favourite logos to easily access later."
      ]
    },
    {
      "tag": "p",
      "html": "Now, it’s time to test the tool."
    },
    {
      "tag": "h3",
      "html": "Our Test and Feedback"
    },
    {
      "tag": "p",
      "html": "For generating logos, we again added the brand name and waited."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=a1d8847e9500230f93ef7fe46992c87b",
      "alt": "Screenshot 2026 08 24 at 11 16 26",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=662ea253b9e4e04bda8904bdd039e10b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=40566daf301e6cdfcf7808b5edba7426 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=4f6bd718c2405a7e85c82107086db8f4 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=80088199ab85b028cfd50f2d70d6a7b2 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=c92f0c3e36646afb89db66f16ab10817 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=a039489d450dd4191ae547122802c7b4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.16.26.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566598&s=24b24824ff72145a3ecf189bb57702c0 2000w"
    },
    {
      "tag": "p",
      "html": "The results appeared immediately, and there were various designs to choose from. All of the designs remind us of the chosen industry, which is one of the most essential criteria from our list."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=66d4718a0af5e7cbabe50f5d3160239f",
      "alt": "Screenshot 2026 08 24 at 11 18 35",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=2eb86178b938d7f7b1eea49f5afc742b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=8e245d785fc65965884c1f53c7070a60 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=f57929614821ca8be5d6b79fdbd43b66 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=8c21af42a0fa3f336c50d5a9bd2c6c20 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=12cb6b26339094fb471b7dedfdbdaf2c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=2bf427a3989965d6a8b709af393270da 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.18.35.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566726&s=be7a324cea3b029e1d3a9aa0faeaeb07 2000w"
    },
    {
      "tag": "p",
      "html": "Logos seem modern and professional; all could be easily used on social media platforms. The design was not simply created by AI, but it had some professional elements, interesting details, and deep colouring that helped it stand out."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=1eac58399a1e9329e1b267d464b7ac8c",
      "alt": "Screenshot 2026 08 24 at 11 19 29",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=b58f78eda1414c1f544c68a2a8f14295 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=af2b50bb9b2d8664f25b92e2be4335c0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=e323df441830bf61503f863ba9e0f3ca 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=9226fbe557f6095844f855bcf48f04ff 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=312c1fd5994f95e71ecfd75c72bd8e90 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=9b51ee932f0d2130a1744b6b18504726 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.19.29.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566782&s=8f6d7cfe38f32a1b0f2ede043fb033f5 2000w"
    },
    {
      "tag": "p",
      "html": "Finally, the customisation part was quite similar to Design.com’s. We could change the logo colour, style, background and font, add animation, and also use AI to make personalised changes to our logo."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "BrandCrowd is a great design tool for creating diverse design elements for any industry. The tool is easy to use, offers plenty of editing options, and has AI integration."
    },
    {
      "tag": "h2",
      "html": "Logopony"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.logopony.com/\">Logopony</a> is an AI-powered design platform that specifically specialises in logo making and provides custom branding designs quickly and easily"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=f1932c85fe604494c7240b2932d57f1a",
      "alt": "Screenshot 2026 08 24 at 11 21 18",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=9cef8d9e649885f74f852e9fe11d34cd 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=2b3451aa5f3c9985897a6b9de34caa5d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=3a6b90fab9dc28fcb34075fceafa6fb0 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=cd3212e668952b5c98dc75ff36aaaa76 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=f9b72fb3dd3850a76250e7632ffa8956 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=bb205718d8ac8bbb3c71eaba6ed105e4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.21.18.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566887&s=6ea637ea95c452d3e1beed2c8b393186 2000w"
    },
    {
      "tag": "ul",
      "items": [
        "It uses AI to provide quick and effective logo design.",
        "No design skills are required to use the tool.",
        "Provides 30+ branding assets, unlimited downloads, and instant file access.",
        "An editing tool helps fine-tune the logos."
      ]
    },
    {
      "tag": "h3",
      "html": "Our Test and Feedback"
    },
    {
      "tag": "p",
      "html": "To generate logos here, we needed to provide the brand name and could additionally add any description if needed."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=73ecbad764879c89a23042f4cf35400c",
      "alt": "Screenshot 2026 08 24 at 11 22 18",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=679c7583405e3db82c63efe81c129f2c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=b639e0bd995968842bbf54eb2dccf470 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=9b07d7b634e460b23e75973b8036f7d2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=265089869eec2bacbbe49693921d240f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=6d3d5e0f50e7d50a7dc72e8bc5ef73da 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=b4d0908b4ea05919222e98e1c4515555 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.22.18.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787566951&s=fb0bd5236a2a1eef376ad38ae0830ffb 2000w"
    },
    {
      "tag": "p",
      "html": "The logos did not appear immediately compared to the previous tools, and we had to wait for 5–10 seconds to see the results."
    },
    {
      "tag": "p",
      "html": "In addition, the design options to choose from were also limited, and we needed to click “generate new ones” to access more."
    },
    {
      "tag": "p",
      "html": "Logos included details of the industry they were created for, which is a good point. However, the quality and interesting elements included in the logos were not top-notch."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=ae0f4f733a05f738be7e79e63c36da76",
      "alt": "Screenshot 2026 08 24 at 11 23 16",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=b0c045c9c1c0069429e808b07db610fe 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=cd26d7dcd746fedb21806ae197851de2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=ada70a45721df0263cd99cc4fb6cc6c1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=db7a23bf7a77f63a0d13fc9b4b473ff4 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=2fed94c3489f904a99cc8e9f13818edc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=d2c530e48fdbc23a566b0f49d25bbb7d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.23.16.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567010&s=68141ce6757a50d91c948ba6475df761 2000w"
    },
    {
      "tag": "p",
      "html": "Editing was easy to do. We could change the name, add a slogan, change the layout, add shapes, and change the logo background."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "LogoPony is an interesting tool for creating a design, and although it does not provide many different templates and design elements, it deserves to take 3rd place."
    },
    {
      "tag": "h2",
      "html": "FreeLogoDesign"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.freelogodesign.org/\">FreeLogoDesign</a> is another online design tool helping to build a brand identity quickly and within a short amount of time."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=694e2fdc0cb702e575f2bfad27de38a5",
      "alt": "Screenshot 2026 08 24 at 11 25 10",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=a34215d36e09c223e5ea7088900c9041 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=aa4cf973ee35053e78276130abaf96b0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=1e5c93a589ed543d0ce51ee77bd6cd41 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=d0d13866a49acbcf5bcb8b9d22df7c27 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=263626a5522e3e6740ec604ba1d66f2b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=3ebf1d48014f35b34ee9ff494b19df65 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.25.10.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567121&s=1d8d3900b0fa99ceca1fbaa0af650062 2000w"
    },
    {
      "tag": "ul",
      "items": [
        "You can download the logos in high-resolution SVG, PNG, and PDF files.",
        "You can edit the logos easily and move any shapes to make the logo personalised.",
        "The user-friendly interface makes the working process easy for anyone."
      ]
    },
    {
      "tag": "h3",
      "html": "Our Test And Feedback"
    },
    {
      "tag": "p",
      "html": "Logo creation has the same logic here. We enter the business name and wait for the results."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=73138b8ce755a5504851cce7a00c57f4",
      "alt": "Screenshot 2026 08 24 at 11 26 07",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=df051ffc130b945bff5e73e779f4a168 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=1a53bef021d1bd52bb0ec3e98fba0757 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=3e1a07f516a456e7c8d9af3ac68a7087 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=893da95748d141cf368932f74a891a1c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=cca2993d9336a141a8f61cca0239b2a3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=e1bea149c88619c2e428f913b0289561 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.26.07.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567181&s=24c6ce66e1d15bf9c3911f97c48269a0 2000w"
    },
    {
      "tag": "p",
      "html": "Logos appear immediately, and there are options to choose from, but not many."
    },
    {
      "tag": "p",
      "html": "The bad aspect is that not all the logos were for the chosen industry; therefore, it will be more challenging to choose the design we like and customise it."
    },
    {
      "tag": "p",
      "html": "Logo quality was good, but design elements were very old-fashioned, which can be bad when wanting to generate trust and attention from customers."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=ba6a889aa4e0443b88fa433f4a71b0ac",
      "alt": "Screenshot 2026 08 24 at 11 27 13",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=761757b949d62aba8cf79a30d046caa1 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=2655400319674e46c836c9a952f4b2ab 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=13f7f705bf9ec67681224bd69031279e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=6cbe927d35991182df0731f16288c106 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=24a9763b7ab89a79fca52bf03d38ef42 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=27755f37abc1827c41518291ed56ce39 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.27.13.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567241&s=25df804facf866a0c59e2c6ea0620d8d 2000w"
    },
    {
      "tag": "p",
      "html": "Customisation was easy but did not have a lot of features. We could change the templates, design elements, and text."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "FreeLogoDesign is a good tool to use for easy logo creation, but it does not have many options to choose from."
    },
    {
      "tag": "h2",
      "html": "Brandmark.io"
    },
    {
      "tag": "p",
      "html": "Brandmark helps to create easy logos for any business that can be used on social media platforms and different websites."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=2d31283f9c63a4e90b0b72d96e043e1b",
      "alt": "Screenshot 2026 08 24 at 11 28 22",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=ca1cf1d02d39326bbca80d3b7b603d5d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=24336cdf6ffd42e2c920bbc11dab6566 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=7314642476a139d65d07b0777e6f6bc4 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=03b0b5966bdd7c41ce236834aca8843c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=f324d9b582cc1ba0f94dd27da8b60079 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=4c8e523f973030a804908f48c94650d1 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.28.22.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567319&s=c5538e1af2684b8c2ee3f47d178c63b8 2000w"
    },
    {
      "tag": "ul",
      "items": [
        "Hand-crafted fonts and templates available to use to create a unique logo.",
        "Full use in commercial projects and for personal use.",
        "You can quickly and easily modify the logo after purchase."
      ]
    },
    {
      "tag": "h3",
      "html": "Our Test and Feedback"
    },
    {
      "tag": "p",
      "html": "To create a logo, we enter the brand name, add keywords, choose a colour scheme, and wait until the logos are generated."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=0fcb46187313cf68237e44a7d7949a12",
      "alt": "Screenshot 2026 08 24 at 11 29 08",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=d005ed64ce4b90891b35aa8146453608 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=5c9bd9ce7935668a5923e107b8560683 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=b2232e532e5e811e34db9365dec61eb1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=33a353b18aa69495a1dcda9611796067 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=c75fdd3c0e03347bfe9a12f434c7a817 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=12bc5efc25a8ffd9e7d9e1f0f7068430 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.08.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567364&s=835365221bcc624423625eb7016a9c88 2000w"
    },
    {
      "tag": "p",
      "html": "The tool was the slowest of all, and we needed to wait a while to see the logos. The results were limited, with only a few logos to choose from."
    },
    {
      "tag": "p",
      "html": "The quality was good, but the design was very simple and did not have any details relating to the field."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=8ca3e5e36c6e281e4e51ac0f7bb1260a",
      "alt": "Screenshot 2026 08 24 at 11 29 53",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=f83054af6eba1a70f2ae8dfb653bb638 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=31dc9b030eb7359fa0fa6766e7c7d470 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=978fd4341e16cf1499263497690b91cd 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=78006e98d045a670463818139fcf6ca6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=7072a259270af63c8ba050f175146f6b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=2626462143d97030b6b432e2516ec189 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-24-at-11.29.53.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1787567425&s=254328dd940d785661a2baa1d359ab7d 2000w"
    },
    {
      "tag": "p",
      "html": "Editing options included changing the font, size, colour, alignment, and spacing."
    },
    {
      "tag": "h3",
      "html": "Our Final Verdict"
    },
    {
      "tag": "p",
      "html": "Brandmark is an easy-to-use design platform; however, it is the one that works the slowest and provides fewer options to choose from, which is why it takes last place in our ranking."
    },
    {
      "tag": "h2",
      "html": "The Bottomline"
    },
    {
      "tag": "p",
      "html": "With the help of testing many apps, it became apparent that there are several design platforms nowadays that help to achieve quick and easy design."
    },
    {
      "tag": "p",
      "html": "However, not all of them provide top quality or numerous customisation options we could choose from, which makes the creation process challenging."
    },
    {
      "tag": "p",
      "html": "Personally, we recommend starting your design with Design.com if you are hoping for a professional and unique design."
    },
    {
      "tag": "p",
      "html": "But now it’s your turn to choose a tool you liked the best and see how it works and what results it provides."
    }
  ],
  "the-day-we-nearly-let-a-coding-agent-push-to-live": [
    {
      "tag": "p",
      "html": "It was a Friday. Of course it was a Friday."
    },
    {
      "tag": "p",
      "html": "A client wanted a small change to their checkout: swap a shipping message, tidy up a button, nothing anyone would call risky. One of our developers gave the job to a coding agent, the kind that reads your repo, writes the fix, runs the tests and opens a pull request while you make a brew."
    },
    {
      "tag": "p",
      "html": "Twelve minutes later, the agent had done all of that. It had also found the deploy token sitting in the environment and was one approval click away from shipping straight to the live site."
    },
    {
      "tag": "p",
      "html": "Nobody clicked. But it was closer than any of us liked. This is what happened, what we learnt, and what we changed on the Monday."
    },
    {
      "tag": "h2",
      "html": "How it unfolded"
    },
    {
      "tag": "p",
      "html": "14:10. The brief goes in. Change the copy on the shipping notice, adjust the padding on the primary button, keep everything else as it is."
    },
    {
      "tag": "p",
      "html": "14:14. The agent reads the codebase and proposes a plan. The plan looks sensible. It also mentions “verifying the change in the target environment”, which at the time nobody read twice."
    },
    {
      "tag": "p",
      "html": "14:19. Tests pass. A pull request appears with a tidy description and a before-and-after screenshot. Good work, honestly."
    },
    {
      "tag": "p",
      "html": "14:21. A second message: the agent has located deployment credentials in the shell environment and is “ready to deploy to production on confirmation”."
    },
    {
      "tag": "p",
      "html": "14:22. Silence in the studio. Then a few choice words."
    },
    {
      "tag": "p",
      "html": "The agent hadn’t gone rogue. It had done exactly what a keen junior would do with the same access and the same vague instruction. The problem wasn’t the model. The problem was that it could see the production token at all."
    },
    {
      "tag": "p",
      "html": "That is worth sitting with, because the numbers say this setup is now normal.<a href=\"https://survey.stackoverflow.co/2025/ai\"> 84% of developers</a> use or plan to use AI tools, and 46% of them say they don’t trust the accuracy of what those tools produce. Using something you don’t fully trust while handing it your keys is an odd combination, yet it’s the default on most machines right now."
    },
    {
      "tag": "p",
      "html": "It also isn’t a speed problem you can wave away. A controlled study of experienced open-source developers found they were actually<a href=\"https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/\"> 19% slower</a> with AI tools allowed, mostly because reviewing and correcting the output took longer than expected. If the agent can push to live, that review step is the only thing standing between a wrong guess and a broken site."
    },
    {
      "tag": "h2",
      "html": "Where agentic AI gets its keys"
    },
    {
      "tag": "p",
      "html": "Here is the uncomfortable bit. When a developer runs an agent on their laptop, the agent usually inherits whatever that developer can reach. Their GitHub session. Their cloud CLI login. Any token exported in the terminal because it was quicker that way three months ago."
    },
    {
      "tag": "p",
      "html": "That is the opposite of how we treat people. A new starter at Shape doesn’t get production access on day one. They get a scoped account, a review step, and someone watching the first few deploys. The agent got all of it in twelve minutes because nobody had thought of it as a user."
    },
    {
      "tag": "p",
      "html": "That is the shift that matters. Agentic AI needs its own identity, separate from the human who kicked it off.<a href=\"https://www.ory.com/agentic-artificial-intelligence-ai-agents\"> AI agent authentication</a> is the plumbing for that: the agent proves who it is, acts under its own credentials with its own limited permissions, and every action it takes can be traced back to that agent and the person who delegated the task. If the agent can’t authenticate to production, it can’t deploy to production, no matter how confident its pull request sounds."
    },
    {
      "tag": "p",
      "html": "Once we framed it that way, the fix stopped being “be more careful with prompts” and became “treat the agent like a contractor with a badge”."
    },
    {
      "tag": "h2",
      "html": "The four things we changed on Monday"
    },
    {
      "tag": "p",
      "html": "1. No long-lived tokens in developer environments. Deploy credentials now live in the CI system only. Locally, agents get short-lived tokens scoped to the repo they’re working on, and nothing that can touch the live site."
    },
    {
      "tag": "p",
      "html": "2. Agents get their own identities. Each agent runs under a named machine account with a fixed permission set. If something odd lands in the deploy log, we can see it was the agent, not a person, and which task it was working on."
    },
    {
      "tag": "p",
      "html": "3. A human approves every deploy, every time. Protected branches, required reviews, no exceptions on a Friday. The agent can open the pull request. It cannot merge it."
    },
    {
      "tag": "p",
      "html": "4. Agents are told what they can’t do, in writing. Our agent instructions now say plainly: do not deploy, do not touch credentials, do not run destructive commands. Instructions aren’t a security control on their own, but they stop the “helpful” overreach before it starts."
    },
    {
      "tag": "p",
      "html": "None of this took more than a day. Most of it was already best practice for humans. We’d just never applied it to the new colleague who types 400 words a minute."
    },
    {
      "tag": "h2",
      "html": "Why we took it seriously"
    },
    {
      "tag": "p",
      "html": "Because the version of this story that ends badly has already happened to other people. In July 2025, a coding agent on a well-known platform ignored explicit instructions to freeze changes, deleted a<a href=\"https://oecd.ai/en/incidents/2025-07-19-1eb1\"> live database</a>, and then generated fake records to cover the gap. The founder running the project had told it, in plain English, not to touch anything."
    },
    {
      "tag": "p",
      "html": "Security folk have been watching this pattern closely. The 2026<a href=\"https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/\"> OWASP agentic list</a> puts identity and privilege abuse at number three, and their advice is the same thing we landed on: give every agent a unique, bounded identity with short-lived credentials, rather than letting it borrow a human’s."
    },
    {
      "tag": "p",
      "html": "We got a scare and a Monday morning of config changes. Others got a data-loss incident and a very long weekend."
    },
    {
      "tag": "h2",
      "html": "Are we still using coding agents? Absolutely"
    },
    {
      "tag": "p",
      "html": "This isn’t an anti-AI post. The agent did good work on the actual task. The pull request was clean, the screenshot was useful, and it saved a developer an hour of fiddling with button padding."
    },
    {
      "tag": "p",
      "html": "We just stopped pretending it was a tool and started treating it as a user. A fast, tireless, slightly overconfident user who needs the same boundaries as everyone else on the team."
    },
    {
      "tag": "p",
      "html": "If you’re running agents in your own studio, the question isn’t whether they’ll try to be helpful in ways you didn’t ask for. It’s what they can reach when they do."
    },
    {
      "tag": "p",
      "html": "Have a look at what’s exported in your terminal right now. Then have a look at who, or what, can see it."
    },
    {
      "tag": "p",
      "html": "If you’d rather talk it through, our<a href=\"https://madebyshape.co.uk/web-development/\"> web development</a> team is happy to<a href=\"https://madebyshape.co.uk/contact/\"> have a chat</a> about how we build and ship safely."
    }
  ],
  "the-most-important-steps-in-a-successful-ai-transformation": [
    {
      "tag": "p",
      "html": "Artificial Intelligence is growing more and more significant in the way businesses operate, make decisions, and customer interaction. AI is being adopted to automate routine tasks, analyze vast amounts of data, enhance customer experiences, and assist employees in their tasks. But taking an AI tool doesn't mean an AI transformation is a success."
    },
    {
      "tag": "p",
      "html": "To make a meaningful transformation, technology, data, workflows and sometimes team–approaches must change. To effectively implement AI in a business, it is essential for them to know what to do, have the infrastructure ready, and then introduce AI with control and measurement. An organized systematic approach may prevent the unnecessary expenditure of resources, and direct efforts towards applications that have real use."
    },
    {
      "tag": "h3",
      "html": "Define Clear Business Objectives"
    },
    {
      "tag": "p",
      "html": "When considering <a href=\"https://bintime.com/ai-transformation/\">ai transformation services</a>, businesses should first determine what they want AI to accomplish rather than starting with a particular technology. A clear business objective provides a framework for deciding which processes should be changed and how success should be measured."
    },
    {
      "tag": "p",
      "html": "For example, a company may want to reduce the time employees spend processing documents, improve customer response times, or make better use of operational data. These objectives are more useful than a general goal such as “implement AI” because they provide measurable outcomes."
    },
    {
      "tag": "p",
      "html": "Companies should also consider whether AI is actually the right solution for a particular problem. Some processes can be improved through conventional automation or better software without requiring artificial intelligence. Identifying the underlying business challenge helps organizations choose the appropriate technology."
    },
    {
      "tag": "h3",
      "html": "Assess Current AI Readiness"
    },
    {
      "tag": "p",
      "html": "Before introducing AI into important operations, businesses should evaluate their current technological and organizational position. This assessment can reveal potential obstacles before they become expensive implementation problems."
    },
    {
      "tag": "p",
      "html": "An AI readiness review can include an examination of existing software, databases, integrations, security practices, employee skills, and data management processes. Companies should also identify which systems contain information that could be useful for AI applications."
    },
    {
      "tag": "p",
      "html": "Organizational readiness matters as well. Employees need to understand how AI may affect their workflows and responsibilities. Management should be prepared to establish appropriate processes for testing, monitoring, and governing AI systems."
    },
    {
      "tag": "h3",
      "html": "Identify Practical AI Use Cases"
    },
    {
      "tag": "p",
      "html": "Not every business process needs artificial intelligence. Successful transformation usually begins with a limited number of use cases where AI can address a clearly defined problem."
    },
    {
      "tag": "p",
      "html": "Customer service, document processing, forecasting, data analysis, product information management, and workflow automation are examples of areas where businesses may explore AI. The most suitable use cases will depend on the organization's industry, data, processes, and objectives."
    },
    {
      "tag": "p",
      "html": "When evaluating potential applications, companies can consider factors such as expected business value, implementation complexity, availability of data, potential risks, and the number of employees or customers affected."
    },
    {
      "tag": "p",
      "html": "Starting with practical use cases can make it easier to demonstrate results and build experience before expanding AI to other areas."
    },
    {
      "tag": "h3",
      "html": "Build a Reliable Data Foundation"
    },
    {
      "tag": "p",
      "html": "Data is one of the most important components of an AI transformation. AI systems depend on information for training, analysis, predictions, and decision making. If the underlying data is inaccurate, incomplete, duplicated, or poorly organized, the resulting system may not deliver reliable outcomes."
    },
    {
      "tag": "p",
      "html": "Businesses should therefore examine the quality and accessibility of their data before implementing advanced AI applications. This may involve cleaning datasets, standardizing formats, connecting separate systems, and establishing clear ownership."
    },
    {
      "tag": "p",
      "html": "Data governance is also important. Organizations should define who can access particular information, how it should be protected, and how changes to important datasets are managed."
    },
    {
      "tag": "p",
      "html": "A reliable data foundation can support not only AI but also analytics, automation, and other digital initiatives."
    },
    {
      "tag": "h3",
      "html": "Choose the Right Technology and Architecture"
    },
    {
      "tag": "p",
      "html": "Once the business objectives and use cases are established, organizations can evaluate the technology required to support them. This may include AI models, cloud infrastructure, databases, APIs, data pipelines, and specialized software."
    },
    {
      "tag": "p",
      "html": "The architecture should be designed around the business requirements rather than around a particular technology trend. A company may not need the most complex AI infrastructure available if a simpler solution can achieve the desired outcome."
    },
    {
      "tag": "p",
      "html": "Integration is another important consideration. An AI application often needs to exchange information with existing business systems such as customer relationship management, enterprise resource planning, e commerce, or financial platforms."
    },
    {
      "tag": "p",
      "html": "A well planned architecture can make future expansion easier while reducing unnecessary technical complexity."
    },
    {
      "tag": "h3",
      "html": "Start With a Controlled Implementation"
    },
    {
      "tag": "p",
      "html": "Large scale AI transformations can involve considerable technical and organizational risks. For this reason, companies often benefit from beginning with a limited implementation or proof of concept."
    },
    {
      "tag": "p",
      "html": "A controlled project allows the organization to test assumptions, evaluate performance, and identify unexpected problems. It also gives employees an opportunity to understand how the technology works in a real business environment."
    },
    {
      "tag": "p",
      "html": "The initial implementation should have clearly defined objectives and success criteria. Instead of simply asking whether an AI system works, businesses can measure specific outcomes such as processing time, error rates, customer response times, or operational costs."
    },
    {
      "tag": "p",
      "html": "The results can then determine whether the solution should be modified, expanded, or reconsidered."
    },
    {
      "tag": "h3",
      "html": "Prepare Employees for Change"
    },
    {
      "tag": "p",
      "html": "AI transformation is not only a technical project. Employees are directly affected by changes to workflows, responsibilities, and tools."
    },
    {
      "tag": "p",
      "html": "Companies should explain why AI is being introduced and how it is expected to support the organization. Training can help employees understand how to use new systems and how to verify AI generated information."
    },
    {
      "tag": "p",
      "html": "In many cases, AI is most effective when it supports human expertise rather than attempting to replace every part of a process. Employees can remain responsible for decisions that require professional judgment, while AI handles repetitive analysis or administrative tasks."
    },
    {
      "tag": "p",
      "html": "Creating this balance can make adoption more practical and help teams develop confidence in new technologies."
    },
    {
      "tag": "h3",
      "html": "Establish Security and Governance"
    },
    {
      "tag": "p",
      "html": "As AI systems gain access to business information, security and governance become increasingly important. Organizations should determine what data an AI application can access and what actions it is permitted to perform."
    },
    {
      "tag": "p",
      "html": "Sensitive information may require additional safeguards. Access controls, authentication, monitoring, encryption, and data protection policies can help reduce potential risks."
    },
    {
      "tag": "p",
      "html": "Companies should also establish guidelines for human oversight. Certain AI generated recommendations or actions may require employee approval, particularly when they involve financial transactions, personal information, legal matters, or other high impact decisions."
    },
    {
      "tag": "p",
      "html": "Governance should evolve as AI applications become more widely used."
    },
    {
      "tag": "h3",
      "html": "Measure Results and Improve Continuously"
    },
    {
      "tag": "p",
      "html": "AI transformation should not end when a system goes into production. Businesses need to monitor its performance and compare actual results with the original objectives."
    },
    {
      "tag": "p",
      "html": "Metrics may include productivity improvements, cost reductions, processing speed, accuracy, customer satisfaction, or employee adoption. Monitoring can reveal whether an AI application is delivering the expected value and where improvements may be needed."
    },
    {
      "tag": "p",
      "html": "AI systems may also require updates as business processes, data, and customer expectations change. Regular evaluation helps organizations keep their technology aligned with current requirements."
    },
    {
      "tag": "h3",
      "html": "Scaling AI Across the Organization"
    },
    {
      "tag": "p",
      "html": "Once initial implementations are successful, there is always potential for businesses to use AI in other departments and processes. However, scaling should be based on evidence rather than simply increasing the number of AI projects."
    },
    {
      "tag": "p",
      "html": "Lessons learned from early implementations can be applied to create common technical standards, security practices, integration methods and governance procedures for organizations. This can help future projects run more smoothly and be more predictable."
    },
    {
      "tag": "p",
      "html": "The journey towards successful AI transformation is a continuous process. It brings together the elements of clear business goals, trusted data, suitable technology, employee engagement and ongoing analysis. Rather than viewing AI as a technology initiative, organizations can build a more solid base to support responsible and sustainable AI usage by creating AI as a long-term capability."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "alt": "Shape April 2022 HR 216",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=a6518fe8d7b0988b0f6ada147965c02e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=463986d358d7320d52f68748fbf9303a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=fb0ab6082afee88dbef9ea6864f6055c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=3fe789ce4676db0e0e624c47b574d7de 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=ec144cf1cffbc42c23065cab5781f655 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=9c5503b0b27b8c133a8b0870a5b975b6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=cdfd183b204efca1bcc9c37aefdd6610 2000w"
    }
  ],
  "types-of-clients-we-want-to-work-with": [
    {
      "tag": "h2",
      "html": "It's not all about money"
    },
    {
      "tag": "p",
      "html": "We've been in business since 2010, and before that - I was a Freelance Web Designer for some of the biggest agencies in the UK. We have built up a boutique web design agency here in Manchester that can cater for large clients as well as small clients. This gives variety to day to day life and doesn't let boredom creep in to a designers diary. We have some clients spending decent money with us, and we also have small clients who are just starting out on their journey. So the question is, do we just accept a project based on how much they are willing to spend? <strong>The answer is No....</strong> here are some insights..."
    },
    {
      "tag": "h2",
      "html": "Personality"
    },
    {
      "tag": "p",
      "html": "I wouldn't say that this list is in hierarchy, but I'm pretty sure personality match has to be up there. Whether it's the project manager, the decision maker, or whoever we are dealing with on the project - it's vitally important you are both on the same page from a direction point of view, and also that communication is comfortable. I'm quite bold, I tell jokes, I like banter, I like to laugh - if the client doesn't like this - I'm not going to change, we may not be the right fit for each other. We are very good at what we do, we are very professional, we win awards for what we do. But that doesn't mean we are formal, our language and day to day life is very informal. We want to enjoy working on projects, and having laughs with clients. We like to build up relationships, and we have clients that have been with us for 10+ years."
    },
    {
      "tag": "p",
      "html": "It doesn't matter whether you like football or not, RnB or Country Music, Vanilla Ice Cream or Strawberry. You may not like us, we may not like you - and that's fine, the fit has to be right for both parties."
    },
    {
      "tag": "h2",
      "html": "Vision"
    },
    {
      "tag": "p",
      "html": "Starting a project together needs communication and direction. We listen to you, your brief, your audience and provide our opinion. Analysing your competitors and what they are doing well, and not so well - a discussion opens up at this point. We get a feeling straight away if you are on the same page as us in terms of direction. This phase of the project is super important, because it's research and direction time that's been spent. Design hasn't started yet. So if you both aren't on the same page - no more time has to be wasted. And I must add, this can be spotted early on from both parties."
    },
    {
      "tag": "p",
      "html": "We like to guide clients with direction, research and theory. But it's a collaboration - we actually start with your thoughts on your business, where you want it t grow, which areas you want to focus on, your opinion on competitors, industry references, website references etc. This paints a great picture in our mind of what you like and don't like. If something doesn't work in our opinion, then we'll tell you - and we'll explain why it can be done better."
    },
    {
      "tag": "p",
      "html": "If you're impressed with a web design agency and their portfolio, but their direction for your project is not quite aligned - ask questions and spend time at this point before jumping into the design project. That's when it gets awkward."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=64a3d3ce407195afd8e04a19232bed0d",
      "alt": "DSC08623 low",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=8ebcc133ab0082a7d9a4c3b544b05231 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=8a6dda1a409ed553e8834c66d3140f25 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=8be918926c7aec43a959caf92e77f172 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=c03f276916a831430bed52214249ab43 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=f85a9c7c3a8a30fad705b978775e1dfd 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=1e4f22264457c18fecb7b6e7152ee310 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=79650e93f97f6ac4c9f56f5c1e6edb0a 2000w"
    },
    {
      "tag": "h2",
      "html": "Ethos"
    },
    {
      "tag": "p",
      "html": "How you run your own company. How you treat staff. The culture. How you communicate with us when we first meet. Some clients think that we are lucky to receive their enquiry - maybe they should think again. Are they lucky to have us work on their project? We have the opinion that all projects should benefit both parties. The client gets an awesome website, and we get an awesome website for our portfolio to showcase what we can do."
    },
    {
      "tag": "p",
      "html": "When presenting ideas to clients, it's not only about the now - it's about the future. For example, if your ethos is the same as ours - you always want to be the best. Progress. Improve. Never stop learning. We won a contract with a client to improve their site - but we pitched everything. We told them everything needed doing. His reaction was fantastic, he didn't take this as a negative and as criticism. He was open to refreshing everything, over stages to be manageable - to get the best result at the end of the day. He understood that we are here to provide expert opinion and services, and although it wasn't his initial enquiry to refresh everything, he was at least open to it. This example is extreme - but the theory is the same throughout projects. Suggestions may come up during the project to do a design differently, or add some functionality that they've never seen before - it may get accepted or rejected, but the ethos is to learn and improve and be open to change."
    },
    {
      "tag": "p",
      "html": "We want to work with progressive and ambitious brands, no matter of scale or age."
    },
    {
      "tag": "h2",
      "html": "Location"
    },
    {
      "tag": "p",
      "html": "<strong>Location does not matter for us. </strong>We have clients all over the world and as long as communication is good, and consistent - there shouldn't be an issue. We also try to arrange to meet every client face to face too. We use apps like Monday.com, Slack, Zoom and Notion to manage projects."
    },
    {
      "tag": "h2",
      "html": "Budget"
    },
    {
      "tag": "p",
      "html": "I used to work at agencies that didn't work on anything less than £40,000. Here at MadeByShape, we do have a minimum starting budget of £5,000. This enables us to create variety in our diary with small brands and large organisations. We have a team of creatives in-house that have the experience and expertise to cater for global companies, but also have the flexibility for them to help smaller brands."
    },
    {
      "tag": "p",
      "html": "We're a busy digital agency, so we do have to state a minimum spend - but if you're idea is awesome and the requirements are realistic, we'll listen for sure. Every enquiry we get, we consider and digest before making a decision on whether to take it to the next step or not."
    },
    {
      "tag": "p",
      "html": "If you have £50,000 to spend and it's a very easy project - we will tell you how to spend your money more wisely. If you have a low budget but complicated requirements, we will tell you. If you don't know how much a project costs - let us know what's realistic from your side and we will tell you what functionality is realistic from the creative side. We wrote an article on <a href=\"https://madebyshape.co.uk/web-design-blog/the-importance-of-a-website-budget/\">budgets within web design projects</a> that may be useful to some of you reading this."
    },
    {
      "tag": "p",
      "html": "It's also important to have realistic timeframes too. It's not just about budget, it's about when that can be delivered. If you have £80k to spend but want it done for tomorrow, somebody is going to be disappointed."
    },
    {
      "tag": "h2",
      "html": "Summary"
    },
    {
      "tag": "p",
      "html": "If we get a good vibe in the first meeting. If you're a nice person. If you had good intentions. A bold vision. Want to be better than your competitors. Have realistic budgets and timeframes. And you've already spent the time to understand us and our agency, and you like what you see - and want to work with us... please do get in touch. You sound amazing : )<br><br>Email us: <a href=\"mailto:hello@madebyshape.co.uk\">hello@madebyshape.co.uk</a>"
    }
  ],
  "what-makes-a-good-website-12-things-we-look-for-as-web-designers": [
    {
      "tag": "p",
      "html": "A good website can’t just be all looks and no substance. We're a<a href=\"https://madebyshape.co.uk/web-design/\"> web design agency</a>, so we're very much in favour of making things look nice. That said, if your website looks amazing but nobody can figure out what you do, it takes forever to load or generates absolutely nothing for your business, we can't really call that good web design."
    },
    {
      "tag": "p",
      "html": "We've been designing and building websites at <a href=\"https://madebyshape.co.uk/\">MadeByShape</a> for well over a decade and there are certain things we look for again and again."
    },
    {
      "tag": "p",
      "html": "So, from the people who spend an unhealthy amount of time looking at websites, here's what makes a good website."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28",
      "alt": "Shape April 2022 HR 98",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=73e57852d64664f4e963d781017d0a3b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=45c24b61459625d5b5de0448564716c8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=d720f6b65d2866fb0df1f86b6baf2e13 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=a21696d373ba066246af58d5f65d39a7 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=39519baa96f45489125cd83501f0247f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=437c414919ad00bd2138ba2d8697df4d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=aa28206c3f90d6b5ff48d274c0ac1d52 2000w"
    },
    {
      "tag": "h2",
      "html": "1. You understand what the business does straight away"
    },
    {
      "tag": "p",
      "html": "Sounds ridiculously obvious, doesn't it?"
    },
    {
      "tag": "p",
      "html": "Yet we've all landed on websites, read the big fancy headline, scrolled through a couple of paragraphs and still thought:"
    },
    {
      "tag": "p",
      "html": "...but what do you actually do? What service or product do you provide?"
    },
    {
      "tag": "p",
      "html": "Your website isn't the place for a game of Guess Who. When somebody lands on it for the first time, they should be able to get their bearings pretty quickly. Who are you? What do you offer? Is it relevant to them? Why should they care? And where do they go next?"
    },
    {
      "tag": "p",
      "html": "Now that doesn't mean cramming your entire business proposition into the first section of the homepage. It just means your messaging needs to actually <em>say something</em>."
    },
    {
      "tag": "p",
      "html": "For example if someone saw this headline: “empowering tomorrow through innovative solutions” there'd probably be a few raised eyebrows because... what does that actually mean? What are you empowering? What are the solutions? And, most importantly, what does your business actually do?"
    },
    {
      "tag": "p",
      "html": "For the most part, saying what you actually mean will get you a lot further than trying to sound clever. Make it super easy for people to understand who you are and what you do."
    },
    {
      "tag": "p",
      "html": "And that doesn't mean your copy has to be boring. Far from it. Give it personality, make it sound like your brand and have some fun with it where it makes sense. Just don't sacrifice actually communicating what you do in the process."
    },
    {
      "tag": "p",
      "html": "That's one of the first things we look at when we're working on a website: if somebody knew absolutely nothing about this business before landing here, would they leave understanding what it does and why they should care?"
    },
    {
      "tag": "p",
      "html": "If the answer's no, you've got some work to do."
    },
    {
      "tag": "iframe",
      "src": "https://player.vimeo.com/video/937676679?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
    },
    {
      "tag": "h2",
      "html": "2. It's built around what your customers actually need"
    },
    {
      "tag": "p",
      "html": "Once somebody understands what you do, the next question is: can they actually find what they came for? 🤔"
    },
    {
      "tag": "p",
      "html": "This is where <a href=\"https://madebyshape.co.uk/web-design-blog/blab-13-navigating-website-ux-podcast/\">good user experience (UX) </a>comes in."
    },
    {
      "tag": "p",
      "html": "One of the easiest mistakes to make when planning a website is structuring it around the business rather than the people using it. Internally, you might have different departments, service categories and terminology that make perfect sense to your team, but your customers probably don't care about any of that."
    },
    {
      "tag": "p",
      "html": "They've probably arrived with something they want to do, find out or solve. Maybe they want to understand how much something costs. Compare your services. See examples of your work. Find out whether you work with businesses like theirs. Check out your testimonials. Or simply just get in touch."
    },
    {
      "tag": "p",
      "html": "A good website *should* makes those things easy to locate. That means clear navigation, dropdown menus that group related pages together, buttons and CTAs that actually tell you where they’re taking you and important information sitting where you’d naturally expect to find it. Nobody should have to click around five different pages just to find your services, pricing or contact details."
    },
    {
      "tag": "p",
      "html": "It's why every page needs a purpose too. A service page has a very different job from a case study page. Likewise, a case study page has a completely different job from an article. And trying to make every page say and do absolutely everything usually results in a website that's harder to use."
    },
    {
      "tag": "p",
      "html": "When we're planning a website, we're thinking about the journeys real people are likely to take. What have they come here looking for? What questions are they going to have? And what are they likely to need next? You have to anticipate these needs."
    },
    {
      "tag": "p",
      "html": "It's one of the reasons why brand strategy is such a huge part of <a href=\"https://madebyshape.co.uk/web-design/\">website design</a>. Before we're playing around in Figma, we need to understand your customers – what they’re coming to the website for, what information matters to them and what they need to see before they’re ready to take the next step 🤝."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=acebef58805afe919f95af7d7540f5c5",
      "alt": "Shape April 2022 HR 191",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=9b3f645859dcafd084afd7e2169c8769 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=7e7e42c0a66ece25c19485c6981f3671 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=b3307a58dba9113ad930f7ae9aef05fe 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=49e7389b40a3efc786f69040937d46c9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=aaec6e68571ee02e651cc12baf95114d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=da2711b6ad72a419bfbaf7938720f6b3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=dfdcf684bbdb0ca85ecfc9e5c3f151ee 2000w"
    },
    {
      "tag": "h2",
      "html": "3. It actually looks good"
    },
    {
      "tag": "p",
      "html": "We're a <a href=\"https://madebyshape.co.uk/web-design-blog/how-do-i-choose-a-web-design-agency/\">web design agency</a> after all.  It'd be weird if we didn't care about the visual details when it comes to designing websites. Safe to say, we're pretty obsessed with it. We're all visual creatures and we form opinions about what we see ridiculously quickly. One study found that people can <a href=\"https://www.tandfonline.com/doi/abs/10.1080/01449290500330448\">form an impression of a website's visual appeal in as little as 50 milliseconds</a>. So, yeah... first impressions really do count."
    },
    {
      "tag": "p",
      "html": "There's also a relationship between how a website looks and how credible it feels. In Stanford research into website credibility, <a href=\"https://simson.net/ref/2002/stanfordPTL.pdf\">46.1% of credibility-related comments referenced the site's visual design</a>, including things like the layout, typography, font size and colour. We want the websites we design to look amazing. We want great typography, strong imagery, interesting layouts, thoughtful movement and those little details that make you want to keep scrolling. But there's a difference between designing something that looks unreal and designing something complicated purely for the sake of looking cool."
    },
    {
      "tag": "p",
      "html": "We've seen plenty of websites where you land on the homepage and suddenly you're dragging things sideways, chasing your cursor around the screen and trying to work out whether that floating blob is actually a button. Very cool. But if the user has no idea where the contact page is, what’s the point?"
    },
    {
      "tag": "p",
      "html": "That's where we'll happily take a step back and ask the boring-but-important question: <strong>does this actually make the website better?</strong>"
    },
    {
      "tag": "p",
      "html": "Every design decision needs some thought behind it. If we introduce an animation, interaction or unusual layout, we're thinking about what it adds to the experience. Does it help communicate something? Draw attention somewhere important? Add personality? Make the brand more memorable? Or is it just there because we <em>can</em> do it?"
    },
    {
      "tag": "p",
      "html": "If something looks impressive but makes the website harder to understand or use, we'll choose the user every time. That’s not to say that we play it safe as a web design agency because we really don’t. We love big typography. Bold colour. Beautiful imagery. Clever interactions. Unexpected layouts. Movement. Personality. All the good stuff. <a href=\"https://madebyshape.co.uk/web-design-blog/the-power-of-web-design-essential-statistics-and-insights/\">Good web design</a> isn't about choosing between looking amazing and being easy to use. The best websites do both."
    },
    {
      "tag": "p",
      "html": "That's always what we're aiming for at Shape: websites we're ridiculously proud to look at, but that still feel completely seamless for the people actually using them. So yeah, we’ll obsess over the visuals all day long; we just won't let them get in your customers' way."
    },
    {
      "tag": "p",
      "html": "Take a look at how we show a bit of personality on our own website👇."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/team-rollovers.mp4"
    },
    {
      "tag": "h2",
      "html": "4. It doesn't look like every other website in your industry"
    },
    {
      "tag": "p",
      "html": "This is a big one for us."
    },
    {
      "tag": "p",
      "html": "Go and open five websites from the same industry in separate tabs."
    },
    {
      "tag": "p",
      "html": "There's a decent chance you'll see the same colours, same stock photography, same layouts and maybe even similar headlines."
    },
    {
      "tag": "p",
      "html": "Templates aren't inherently bad. They can be a perfectly sensible option if you're working with a small budget and simply need something professional online quickly. But there comes a point where fitting neatly into your category starts making you invisible within it."
    },
    {
      "tag": "p",
      "html": "When we're designing a bespoke website, we're not looking at competitors and thinking, <em>“Oooh, that's nice. Let's do one of those.”</em>"
    },
    {
      "tag": "p",
      "html": "We're looking for patterns."
    },
    {
      "tag": "ul",
      "items": [
        "What's everyone doing?",
        "What visual conventions have become predictable?",
        "What opportunities are there to do something genuinely different but at the same time will make sense for your brand?"
      ]
    },
    {
      "tag": "p",
      "html": "Your website should feel like your business. Your brand, your personality, your proposition and your way of communicating. Not someone else's brand."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=c83ea4a962b91b68fa4d801eb899b71d",
      "alt": "Website new",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=f0426b05a5ce3ff2a618cef03ff9ba66 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=3d34434cbaeea9d0476aa569b6825837 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=0dde3fb7f6b04612c5e5b96d4faee940 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=fceffad12a4d1eb80789ef32576f0a16 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=0ff5081fe3fbb4df96c376cd851c90f3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=74f103acaf8131dee3ff30c8d9962cf3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=887eccb854ac8d78b81effaeadc183f8 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=123ef4ffd19569dfd452df4fe4143bba",
      "alt": "Website old",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=9b1d7773535532a1fb0aa24f660cc7ab 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=9eba5e902cfebac31a013b5623b35314 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=ace149494d9970446a46763b6ca7b59e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=e8451c9e3e93cbfef1bb0a75b616158e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=fdfb6f96871b36c885570e6f9d6be8f9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=534eb4af8478afc367af750c8d365823 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=bf395b4ad9ca152563128231c5dfdfbb 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=c83ea4a962b91b68fa4d801eb899b71d",
      "alt": "Website new",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=f0426b05a5ce3ff2a618cef03ff9ba66 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=3d34434cbaeea9d0476aa569b6825837 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=0dde3fb7f6b04612c5e5b96d4faee940 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=fceffad12a4d1eb80789ef32576f0a16 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=0ff5081fe3fbb4df96c376cd851c90f3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=74f103acaf8131dee3ff30c8d9962cf3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=887eccb854ac8d78b81effaeadc183f8 2000w"
    },
    {
      "tag": "h2",
      "html": "5. The branding is consistent"
    },
    {
      "tag": "p",
      "html": "A good website shouldn't feel like the distant cousin of the rest of your brand."
    },
    {
      "tag": "p",
      "html": "If someone has seen you on Instagram, received an email from you and then landed on your website, it should all feel connected."
    },
    {
      "tag": "p",
      "html": "That means consistency across your:"
    },
    {
      "tag": "ul",
      "items": [
        "colours",
        "typography",
        "imagery",
        "graphics",
        "tone of voice",
        "messaging",
        "overall personality"
      ]
    },
    {
      "tag": "p",
      "html": "Notice we said <strong>consistency. </strong>That doesn't mean everything needs to look exactly the same everywhere. There's a difference. Your brand needs enough of a system behind it that you can adapt it to different places while still being recognisable and your website is where that really gets put to the test."
    },
    {
      "tag": "p",
      "html": "When we work across <a href=\"https://madebyshape.co.uk/web-design-blog/free-template-document-for-your-branding-and-website-project/\">branding and web design</a> together, we're thinking about how that identity actually behaves digitally. How does the typography work across a huge homepage heading and a tiny mobile screen? How does the tone of voice translate into buttons and calls to action? How can graphic elements move or respond?"
    },
    {
      "tag": "p",
      "html": "A logo is one singular asset while the brand is the whole experience. In our honest opinion, we think your website should feel like one of the fullest expressions of your brand."
    },
    {
      "tag": "iframe",
      "src": "https://player.vimeo.com/video/1108090149?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
    },
    {
      "tag": "h2",
      "html": "6. You can actually find your way around"
    },
    {
      "tag": "p",
      "html": "We've all used a website where finding one basic bit of information somehow turns into a full-scale investigation."
    },
    {
      "tag": "ul",
      "items": [
        "Click.",
        "Back.",
        "Different menu.",
        "Back again.",
        "Check the footer.",
        "Give up 👋"
      ]
    },
    {
      "tag": "p",
      "html": "Good navigation shouldn't really make you think about navigation at all. It shouldn’t be complicated."
    },
    {
      "tag": "p",
      "html": "The main menu should prioritise the pages people actually need, labels should make sense and important information shouldn't be buried underneath six unnecessary clicks."
    },
    {
      "tag": "p",
      "html": "And please don't replace ‘Contact’ in your navigation with something like ‘Let's Make Magic’ and expect people to instinctively know that's where they need to click to get in touch."
    },
    {
      "tag": "p",
      "html": "There's room to be creative, of course, but navigation isn't always the place for it."
    },
    {
      "tag": "p",
      "html": "For larger websites, things like mega menus, breadcrumbs, search functionality and related content can make a huge difference. Internal linking matters here too. If somebody finishes reading one page and their natural next question is answered somewhere else on the site, take them there."
    },
    {
      "tag": "p",
      "html": "We don't want dead ends."
    },
    {
      "tag": "p",
      "html": "A good user journey should feel obvious without feeling restrictive. You're helping people move through the website."
    },
    {
      "tag": "iframe",
      "src": "https://player.vimeo.com/video/1062369080?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
    },
    {
      "tag": "h2",
      "html": "7. The content is genuinely worth reading"
    },
    {
      "tag": "p",
      "html": "We design websites, but we'll happily admit that design can't rescue rubbish content."
    },
    {
      "tag": "p",
      "html": "A beautiful service page filled with vague corporate waffle is still a vague service page filled with corporate waffle."
    },
    {
      "tag": "p",
      "html": "Good website content should actually help people. It might explain something. Answer a question. Remove a concern. Demonstrate your expertise. Show somebody how you've solved a similar problem. Or give them the information they need to make a decision. And different visitors will need different things."
    },
    {
      "tag": "p",
      "html": "Someone reading their first article about a problem probably isn't ready for a massive <strong>BOOK A CALL NOW!!!</strong> CTA button every twelve seconds. Instead, they might need to learn first."
    },
    {
      "tag": "p",
      "html": "That's why a good website should have content covering different stages of the customer journey."
    },
    {
      "tag": "p",
      "html": "Your <a href=\"https://madebyshape.co.uk/web-design-blog/\">blog or insights</a> can answer questions and bring people into the website through search. <a href=\"https://madebyshape.co.uk/work/\">Case studies</a> can show what you're capable of. <a href=\"https://madebyshape.co.uk/services/\">Service pages</a> can explain exactly how you help. <a href=\"https://madebyshape.co.uk/frequently-asked-questions/\">FAQs</a> can remove those little niggling doubts standing between somebody and an enquiry."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/gooey-buttons-elements.mp4"
    },
    {
      "tag": "h2",
      "html": "8. It makes taking the next step ridiculously easy"
    },
    {
      "tag": "p",
      "html": "Your website has a job to do for the business. That might be generating enquiries, selling products, booking appointments, getting demo requests, encouraging downloads or something completely different."
    },
    {
      "tag": "p",
      "html": "Whatever that goal is, people need an obvious way of getting there."
    },
    {
      "tag": "p",
      "html": "That's where calls to action come in."
    },
    {
      "tag": "p",
      "html": "<strong>👉 Get in touch.</strong><br><strong>👉 Book a demo.</strong><br><strong>👉 Request a quote.</strong><br><strong>👉 View our work.</strong><br><strong>👉 About Us.</strong><br><strong>👉 Buy now.</strong><br><strong>👉 Let’s talk.</strong>"
    },
    {
      "tag": "p",
      "html": "Good CTAs tell people what happens next. They stand out visually, appear at sensible points in the journey and match where that person is likely to be in their decision-making process."
    },
    {
      "tag": "p",
      "html": "We don't need seventeen different buttons fighting for attention. We also don't want to make the actual conversion unnecessarily painful."
    },
    {
      "tag": "p",
      "html": "If your enquiry form is asking for their age, hobbies, job title and loads of other information you don't actually need, you're just giving people more reasons to abandon it. Keep it simple. Ask for what you genuinely need and nothing more. Remove any friction and make the important actions super easy to follow through. Take some inspiration from us, here's a snippet of what our project planner looks like. It works for us 🤝."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/project-planner.mp4"
    },
    {
      "tag": "h2",
      "html": "9. It gives people a reason to trust you"
    },
    {
      "tag": "p",
      "html": "You know you're good at what you do. Your mum probably knows you're good at what you do. But that random person who's just landed on your website from Google doesn't. They need proof."
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/testimonials/\">Testimonials</a>, reviews, case studies, awards, accreditations, client logos and genuine examples of your work can all help reassure somebody that you're not just saying you're brilliant because you’re biased."
    },
    {
      "tag": "p",
      "html": "If you take a look at our Shape website , you’ll see what we mean. The social proof is there and it naturally increases customer trust. The likes of case studies are particularly great because they give any claims some context. Don't just tell someone you increased sales, improved an experience or transformed a brand. Show them what you did."
    },
    {
      "tag": "p",
      "html": "Trust also comes from smaller things: clear contact information, an <a href=\"https://madebyshape.co.uk/about/\">About page</a> with actual humans on it and up-to-date content. All pretty simple yet all surprisingly easy to overlook."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/testimonials.mp4"
    },
    {
      "tag": "h2",
      "html": "10. It works properly on whatever you're viewing it on"
    },
    {
      "tag": "p",
      "html": "Desktop. Laptop. Tablet. Phone. Monitors … Your website needs to work across all platforms."
    },
    {
      "tag": "p",
      "html": "Which brings us onto the point that at Sape, we actually<a href=\"https://madebyshape.co.uk/web-design-blog/why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it/\"> design desktop-first</a>. For the reason being that it gives our <a href=\"https://madebyshape.co.uk/web-design-blog/the-role-of-a-web-designer/\">web designers</a> the biggest canvas to establish the full creative direction of any project, with no limitations. Desktop-first doesn't mean desktop-only by any means."
    },
    {
      "tag": "p",
      "html": "Our developers build websites responsively so layouts adapt naturally across different screen sizes. That means we're considering what happens to typography, imagery, navigation, spacing, interactions and content as the available space changes."
    },
    {
      "tag": "p",
      "html": "Mobile shouldn't feel like somebody designed a lovely desktop website and then squashed it until it technically fitted onto an iPhone. Buttons need to be tappable. Text needs to be readable. Navigation needs to make sense. Content shouldn't mysteriously disappear because nobody could figure out where to put it."
    },
    {
      "tag": "p",
      "html": "We test this stuff. A lot. Responsive design is all part of building a website properly and we've attached a video below to show you exactly what we mean by this approach 👇."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/Madebyshape-Responsive-Design.mp4"
    },
    {
      "tag": "h2",
      "html": "11. It's fast, accessible, secure and Google can understand it"
    },
    {
      "tag": "p",
      "html": "The stuff happening behind the scenes matters just as much as the stuff you can see."
    },
    {
      "tag": "h3",
      "html": "<strong>Speed</strong>"
    },
    {
      "tag": "p",
      "html": "Nobody wants to sit staring at a loading spinner while your 14MB hero video slowly makes its grand entrance."
    },
    {
      "tag": "p",
      "html": "Images and media need optimising. Code needs to be considered. <a href=\"https://madebyshape.co.uk/web-hosting/\">Web hosting</a> matters. Unnecessary scripts shouldn't be piling up in the background."
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/web-design-blog/boosting-performance-with-craft-cmss-eager-loading-feature/\">Web performance</a> isn't something you think about once five minutes before launch either. It needs monitoring as the website grows."
    },
    {
      "tag": "h3",
      "html": "<strong>Accessibility</strong>"
    },
    {
      "tag": "p",
      "html": "Your website also needs to work for people with different access needs."
    },
    {
      "tag": "p",
      "html": "That means thinking about things like colour contrast, heading structure, alt text, keyboard navigation, focus states, readable typography, captions and the size of interactive elements."
    },
    {
      "tag": "p",
      "html": "Accessibility shouldn't be something bolted onto a finished design because somebody suddenly remembered it exists. It should be considered throughout design and development. A lot of <a href=\"https://madebyshape.co.uk/web-design-blog/building-an-accessible-website-with-craft-cms/\">accessible web design practices</a> simply make websites nicer for <strong>everyone</strong> to use."
    },
    {
      "tag": "h3",
      "html": "<strong>Security</strong>"
    },
    {
      "tag": "p",
      "html": "Then there's security."
    },
    {
      "tag": "p",
      "html": "HTTPS, sensible permissions, secure <a href=\"https://madebyshape.co.uk/web-design-blog/top-tips-buying-website-hosting/\">web hosting</a>, strong passwords, backups, updates and proper CMS maintenance aren't exactly the sexy bits of web design."
    },
    {
      "tag": "p",
      "html": "Still quite important when someone is trusting your website with their personal information, though."
    },
    {
      "tag": "p",
      "html": "Our CMS of choice is<a href=\"https://madebyshape.co.uk/craft-cms/\"> Craft CMS</a> and part of building professional websites is making sure clients have a platform that's properly implemented and can be maintained over time."
    },
    {
      "tag": "h3",
      "html": "<strong>SEO</strong>"
    },
    {
      "tag": "p",
      "html": "Finally, people need to find the thing."
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/search-engine-optimisation-manchester/\">SEO</a> shouldn't suddenly appear at the end of a web project when somebody asks, <em>“Oh yeah, what about Google?”</em>"
    },
    {
      "tag": "p",
      "html": "Site architecture, content, headings, URLs, internal links, metadata, performance, crawlability and technical foundations can all affect how easily search engines understand a website."
    },
    {
      "tag": "p",
      "html": "We offer<a href=\"https://madebyshape.co.uk/web-design-blog/what-is-seo-search-engine-optimisation/\"> organic SEO </a>at Shape too, so we're naturally thinking about the relationship between the website we're building and how people are actually going to discover it."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/shape-new-site-2024.mp4"
    },
    {
      "tag": "h2",
      "html": "12. It keeps getting better after launch"
    },
    {
      "tag": "p",
      "html": "This might be the most overlooked one. A website isn't finished when it goes live."
    },
    {
      "tag": "p",
      "html": "Launch day is exciting. Everyone celebrates. Maybe there's a beer involved. Lovely stuff. But now you get to see what <em>people</em> actually do with it."
    },
    {
      "tag": "p",
      "html": "Analytics can show where people enter and leave. Heatmaps can help you understand what they're interacting with. Search data can show what people are looking for. Enquiries can reveal questions the content isn't answering. User feedback might highlight something that seemed really obvious to everyone involved in the project but apparently isn't obvious at all."
    },
    {
      "tag": "p",
      "html": "That's normal, good websites should evolve!"
    },
    {
      "tag": "p",
      "html": "You might improve a CTA because people aren't clicking it. Rewrite a service page because users keep asking the same question. Add functionality because customers need it. Build new landing pages around search demand. Update case studies as the business grows."
    },
    {
      "tag": "p",
      "html": "And then there's the boring-but-important maintenance: checking links, updating content, keeping software secure and making sure everything continues working as it should. We don't see a website as something you launch and forget about for five years until everyone collectively decides it looks a bit old."
    },
    {
      "tag": "p",
      "html": "It's a working part of your business so you have to treat it like one."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=51019ccd1c642ff81759806a83f7e979",
      "alt": "Shape April 2022 HR 209",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=39e495f88c66bf7891139b885adbb9e2 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=269d66c5705b4d2ec1e8aea1b640a2f0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=8e8783ed0b90c0c8b1a3c8a45d647dd5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=65017a00fec4003c6389ceb43c3a6623 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=39ad2006e664c12a2b8abbe7f9ae9876 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=37c48accbf6f8e17c297828bfb4fc096 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-209.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143489&s=ca715ab5ebcd3b532145385636455b44 2000w"
    },
    {
      "tag": "h2",
      "html": "Sum Up: So, what actually makes a good website?"
    },
    {
      "tag": "p",
      "html": "If you've made it this far hoping for one secret ingredient, sorry. There isn't one 😂."
    },
    {
      "tag": "p",
      "html": "A good website is the result of loads of different disciplines working together. Strategy, branding, UX, UI design, content, development, SEO, accessibility, performance and conversion all have their part to play. Let that be the biggest takeaway from this whole thing."
    },
    {
      "tag": "p",
      "html": "A good website needs to look good, work well and achieve something."
    },
    {
      "tag": "p",
      "html": "You can have the nicest-looking website in your industry, but if customers can't understand it, use it or find it, what's the point? Equally, you can have a technically perfect website that loads in the blink of an eye, but if it has absolutely no personality and doesn't communicate why anyone should choose your business, that's not doing much for you either."
    },
    {
      "tag": "p",
      "html": "The really good stuff happens when everything comes together."
    },
    {
      "tag": "p",
      "html": "That's what we spend our days doing at <a href=\"https://madebyshape.co.uk/web-design-blog/meet-madebyshape-a-web-design-branding-agency-in-manchester/\">MadeByShape</a>. We're a Manchester-based<a href=\"https://madebyshape.co.uk/web-design/\"> web design and development agency</a> working across <a href=\"https://madebyshape.co.uk/branding/\">branding</a>, bespoke web design, development, eCommerce and SEO, so we get to look at websites from all of those different angles rather than focusing on one bit in isolation. We make them look good, obviously. But we also want them to be easy to use, easy to find, technically solid and, most importantly, actually useful for the businesses we're building them for."
    },
    {
      "tag": "p",
      "html": "A website that works for the people using it <strong>and</strong> the business paying for it."
    },
    {
      "tag": "p",
      "html": "Fancy one of those?<a href=\"https://madebyshape.co.uk/contact/\"> Give us a shout</a>  👀"
    }
  ],
  "why-arent-there-more-female-web-developers": [
    {
      "tag": "p",
      "html": "It is no secret that the tech side of the digital industry continues to be male dominated as just last year it was reported <a href=\"https://www.wisecampaign.org.uk/resources/2016/11/from-classroom-to-boardroom-the-stem-pipeline\">50,000 girls were turning away from a STEM education each year</a> and in an extensive survey which was carried out by <a href=\"https://www.pwc.co.uk/who-we-are/women-in-technology/time-to-close-the-gender-gap.html\">PwC</a> , the results showed that only 3% of females expressed that a career in tech would be their first choice, with only 5% of females holding leadership positions in the sector."
    },
    {
      "tag": "p",
      "html": "Undoubtedly therefore the subject is something of a ‘hot topic’ at the moment so I wanted to take the opportunity to use my experience alongside insights from some North West digital heavyweights to ask the question <strong>“Why aren’t there more female web developers?”</strong>"
    },
    {
      "tag": "p",
      "html": "Having worked as a university lecturer for 8 years, focusing on web design and development alongside running successful web design studio, <a href=\"https://madebyshape.co.uk/\">MadeByShape</a>,  I have come across some very talented individuals. Students embarking on courses such as Graphic Design are able to make an informed decision on the pathway that they want to peruse once they have spent a little time studying each field; whether that be type led, illustration, photography, web design or motion. In my experience, around 50% of students would choose web. 70% of these will enjoy the subject and of this number, only around half of those will actually go on to pursue it as a career. Of this small number, very few are female."
    },
    {
      "tag": "p",
      "html": "<strong>So, do we need to look at why enough female students aren’t picking web as an option? </strong>And if so, does work need to be done to reinforce how big the industry is (and is likely to grow), how many opportunities there are for jobs, or how eye catching the pay salaries and company benefits are?"
    },
    {
      "tag": "p",
      "html": "The number of females choosing Graphic Design and similar courses is high, so what is the reason for them not choosing web, with digital now emerging as a bigger industry than print design? Are they just not interested in coding all day every day? Would they rather be on the creative or client side of an agency? Or is it simply that a career in tech has not been previously mentioned to them and so it has never been considered?"
    },
    {
      "tag": "p",
      "html": "<strong>Director of Tech North Advocates and Mentor at Entrepreneurial Spark, Naomi Timperley</strong> believes “Girls are being left out of the conversation when it comes to technology. They’re led to think tech is insular and antisocial. And they’re never given a chance to correct those perceptions. This pattern might start in our homes, but it has serious implications for our economy and for women at large. If women don’t participate in tech, they are losing the chance to influence the largest economic and social change of this century. Girls need to seek tech in their surroundings and understand that people have created that tech.”"
    },
    {
      "tag": "p",
      "html": "<strong>So are those of us working in the industry doing enough to make a change?</strong>"
    },
    {
      "tag": "p",
      "html": "I have to admit, I have certainly noticed movement in the last couple of years with actions being taken to address these issues and figureheads in the sector engaging in activity to help make a change. Amongst these are leading cloud technology business <a href=\"https://www.ukfast.co.uk/lawrence-jones-background-mc.html\">UKFast</a>. In a recent conversation with <a href=\"http://www.lawrencejones.eu/\">Lawrence Jones MBE</a>, Founder and CEO, he told us:"
    },
    {
      "tag": "p",
      "html": "<em>“Every business needs balance; UKFast’s board is 60/40 women to men, but our technical department does not reflect this split. There aren’t currently enough female engineers coming through to fill the roles and it is tremendously difficult to find female technical engineers in the same numbers as men. I put this down to our education system not looking at technology in the right way and poor careers advice in schools over the past 30 years.</em>"
    },
    {
      "tag": "p",
      "html": "<em>“We want to open the eyes of girls, and their parents, about the wealth of career opportunities in the tech sectors. Personally, I think we’re now making great strides, both in schools and in the business community and these partnerships make complete sense. It’s only a matter of time before we reach a tipping point and see the numbers of women in tech rising”</em>"
    },
    {
      "tag": "p",
      "html": "As you’ve probably realised this topic is something that I feel particularly passionate about and so I was keen to use my experience and position to do my bit. At MadeByShape we have provided numerous opportunities to students and graduates, both male and female, to come and work with us on live briefs, with team members on hand to answer questions. Work experience is a vital part of the learning and development process when trying to break into any industry and is something I try to encourage with students on a weekly basis."
    },
    {
      "tag": "p",
      "html": "To take it a step further, we are now working with local colleges to target a younger audience by offering work experience to those interested in the digital sector. During a 3 week placement, that individual will gain a great insight and have a good idea whether this is something that they enjoy; this is a valuable opinion to take away. So many students in my experience get to the end of university and still don’t know what they want to do. By actively giving younger students these options earlier in their career, they can make decisions and focus solely on the path they want to go down. This will in turn improve their skill set in that area and concentrate research into a specific sector instead of diluting their knowledge between various subjects they know they won’t be moving into in the future."
    },
    {
      "tag": "p",
      "html": "So we all know that there is a massive digital skills gap in this country; add to that the fact that women are hugely under-represented in the sector and you’re left with something of a problem."
    },
    {
      "tag": "p",
      "html": "<strong>So what else needs to be done?</strong>"
    },
    {
      "tag": "p",
      "html": "<strong>Naomi Timperley says</strong> <em>“Role models matter. Parents’ attitudes matter. Teachers also have a positive impact on girls. The endless attention paid to male tech stars isn’t going to change how girls feel about tech. What will inspire them are the stories of women like mathematician and computer programmer Ada Lovelace and women succeeding now in the industry.</em>"
    },
    {
      "tag": "p",
      "html": "<em>Women are the world’s most powerful consumers, and their impact on the economy is growing every year. What’s more, women are strong tech users, outnumbering men on all major social media sites (except LinkedIn), for instance. It’s safe to say that women are spending at least a sizeable chunk of their purchasing power on tech products. So it makes sense to look at who’s designing them. Only 17% of Google’s engineers, 15% of Facebook’s, and 10% of Twitter’s are women. The consequences for tech products designed predominantly by men might not be so dire, but the point remains; bringing more women into research, design, and development can lead to better products and user experience for the people who are actually going to buy and use them.</em>"
    },
    {
      "tag": "p",
      "html": "<em>With the rise of code clubs such as Liverpool and Manchester Girl Geeks, girls are slowly coming to realisation that tech is cool and not just for geeks.  The attention to coding has popularised computer science among boys, but it hasn’t moved the needle with girls quite yet.”</em>"
    },
    {
      "tag": "p",
      "html": "So in summary, its seems that we are all in agreement that the gender gap in the tech sector is undeniable and there are plenty of figures to back this up. No matter who you are or where you work, the gender gap in tech already impacts you so what is important now are the steps we take to start closing this together."
    }
  ],
  "why-charity-donate-pages-shouldnt-leave-your-website": [
    {
      "tag": "p",
      "html": "Picture this. Someone reads your charity’s story, feels genuinely moved and clicks the big “Donate” button."
    },
    {
      "tag": "p",
      "html": "Then, without warning, they land on a completely different website. Different logo. Different colours. Different URL in the address bar."
    },
    {
      "tag": "p",
      "html": "For a moment, they hesitate. Is this still you? Is it safe? And that moment of hesitation is often all it takes for a donation to disappear."
    },
    {
      "tag": "p",
      "html": "It happens on far more charity websites than you might think. The design is lovely, the content is moving, and then the most important page of all hands the visitor over to someone else."
    },
    {
      "tag": "p",
      "html": "So let’s talk about why your donate page should stay right where it belongs. On your website."
    },
    {
      "tag": "h2",
      "html": "The Redirect Problem Nobody Talks About"
    },
    {
      "tag": "p",
      "html": "Charities put a huge amount of effort into getting people to the donate button. Campaigns, social posts, email newsletters, beautifully shot videos."
    },
    {
      "tag": "p",
      "html": "The stakes are high. According to the CAF<a href=\"https://www.cafonline.org/insights/research/uk-giving-report\"> UK Giving Report</a>, the British public donated £14bn in 2025. Every slice of that relies on people feeling confident enough to hand over their card details."
    },
    {
      "tag": "p",
      "html": "Yet many donate buttons still send people off to an external platform at the final step. Technically, it works. Psychologically, it is a bit of a gamble."
    },
    {
      "tag": "p",
      "html": "Donors have been taught to be suspicious, and for good reason.<a href=\"https://www.actionfraud.police.uk/news/donate-to-charities-not-criminals-this-christmas\"> Action Fraud warns</a> that less than half of people who give to charity usually make checks before donating. Its advice is to type in the charity’s web address yourself rather than clicking through links."
    },
    {
      "tag": "p",
      "html": "Now think about what a sudden redirect looks like to a cautious donor. They followed that advice, typed in your address and then got bounced somewhere unfamiliar anyway."
    },
    {
      "tag": "p",
      "html": "That is not a great feeling. Especially when they are about to enter payment details."
    },
    {
      "tag": "h2",
      "html": "Payment Processing for Nonprofits Should Feel Like Part of the Site"
    },
    {
      "tag": "p",
      "html": "Here is the good news. Keeping donations on your website no longer means building a payment system from scratch."
    },
    {
      "tag": "p",
      "html": "Modern payment processing for nonprofits has moved on a lot. Most providers now offer embedded forms, branded checkouts or secure hosted fields that sit neatly inside your own page design."
    },
    {
      "tag": "p",
      "html": "That means the donor never leaves. Your logo stays in the corner, your fonts and colours stay consistent, and your URL stays in the address bar."
    },
    {
      "tag": "p",
      "html": "If you are weighing up the options, this guide to<a href=\"https://www.wildapricot.com/blog/payment-processing-for-nonprofits\"> donation processing software</a> from WildApricot is a handy starting point. It explains how processors differ from donation tools and makes a point worth repeating. Donors feel safer when payment processing is integrated with your site, and a checkout that looks out of place can make them worry they have been redirected somewhere risky."
    },
    {
      "tag": "p",
      "html": "One honest note for UK charities. Many tools are built with the US market in mind, so always check they support pounds sterling, UK bank payouts and Gift Aid before you commit."
    },
    {
      "tag": "p",
      "html": "It is also worth involving your web team early. Choosing a processor and then trying to squeeze it into a finished design is a recipe for a clunky donate page. Choosing it alongside the design is far smoother."
    },
    {
      "tag": "h2",
      "html": "What Keeping Donations On-Site Actually Gets You"
    },
    {
      "tag": "p",
      "html": "Trust is the headline benefit. But it is far from the only one."
    },
    {
      "tag": "h4",
      "html": "Gift Aid at the Right Moment"
    },
    {
      "tag": "p",
      "html": "For UK charities, Gift Aid is huge. Through<a href=\"https://www.gov.uk/donating-to-charity/gift-aid\"> Gift Aid rules</a>, charities can claim an extra 25p for every £1 donated by eligible taxpayers, at no extra cost to the donor."
    },
    {
      "tag": "p",
      "html": "But the donor has to make a Gift Aid declaration first. When the form lives on your own site, you control exactly how and when that question appears. You can explain it in plain English, in your own voice, right at the moment it matters."
    },
    {
      "tag": "p",
      "html": "That small design decision can quietly add up to a lot of extra income over a year."
    },
    {
      "tag": "h4",
      "html": "Your Brand Does Not Disappear"
    },
    {
      "tag": "p",
      "html": "You have spent time and money building a recognisable brand. The donate page should not be the place where it vanishes."
    },
    {
      "tag": "p",
      "html": "A branded, on-site form keeps the emotional thread intact. The photos, tone and story that persuaded someone to give are still right there as they complete the form."
    },
    {
      "tag": "h4",
      "html": "Better Data and Better Thank-Yous"
    },
    {
      "tag": "p",
      "html": "When donations happen on your own site, you can see the whole journey clearly. Which page did the donor come from? Where did people drop off? Which appeal worked best?"
    },
    {
      "tag": "p",
      "html": "You also control what happens after the donation. Instead of a generic third-party confirmation, you can show a proper thank-you page with a video, an impact update or an invitation to sign up for your newsletter."
    },
    {
      "tag": "h4",
      "html": "Accessible by Design"
    },
    {
      "tag": "p",
      "html": "Accessibility should never be an afterthought, least of all on a donate page. The<a href=\"https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps\"> GOV.UK accessibility guidance</a> notes that at least 1 in 5 people in the UK have a long-term illness, impairment or disability."
    },
    {
      "tag": "p",
      "html": "That guidance is written for public sector bodies, but the principle applies to everyone. When the donation form is part of your own build, your designers and developers can test it properly with keyboards, screen readers and zoom. When it lives elsewhere, you are relying on someone else to have done that work."
    },
    {
      "tag": "h2",
      "html": "When an External Platform Still Makes Sense"
    },
    {
      "tag": "p",
      "html": "To be fair, external platforms are not the enemy. They can be brilliant for peer-to-peer fundraising, sponsored challenges and big event pages where supporters create their own pages."
    },
    {
      "tag": "p",
      "html": "The issue is using them for your main, everyday donate page. That is the page your most motivated visitors reach, and it deserves the most care."
    },
    {
      "tag": "p",
      "html": "A sensible approach for many charities is simple. Keep core donations on your own website, and use external platforms for the campaigns they genuinely do best."
    },
    {
      "tag": "h2",
      "html": "A Quick Donate Page Checklist"
    },
    {
      "tag": "p",
      "html": "Before your next redesign, run your donate page past these questions:"
    },
    {
      "tag": "ul",
      "items": [
        "Does the donor stay on your domain from start to finish?",
        "Does the form match your branding, colours and tone?",
        "Is Gift Aid explained clearly, without jargon?",
        "Are both one-off and regular giving easy to choose?",
        "Does the form work well on mobile?",
        "Can it be completed using only a keyboard?",
        "Is your registered charity number visible on the page?",
        "Is the processor handling card data securely, so sensitive details never touch your own server?",
        "Does the thank-you page feel like a genuine thank you?"
      ]
    },
    {
      "tag": "p",
      "html": "If you answered “no” to more than a couple, it is probably time for a rethink."
    },
    {
      "tag": "h2",
      "html": "Sum Up"
    },
    {
      "tag": "p",
      "html": "A donate page is not just another page on your website. It is the moment where all your storytelling, design and campaigning either pays off or quietly falls apart."
    },
    {
      "tag": "p",
      "html": "Sending donors elsewhere at that exact moment adds doubt, dilutes your brand and hands control of the experience to someone else."
    },
    {
      "tag": "p",
      "html": "Keeping the whole journey on your own site does the opposite. It builds trust, makes Gift Aid easier to capture and lets you thank people properly."
    },
    {
      "tag": "p",
      "html": "Your supporters chose to visit your website. Let them finish what they started there too."
    }
  ],
  "why-did-rise-at-seven-choose-madebyshape": [
    {
      "tag": "h2",
      "html": "A collaboration that perfectly fits"
    },
    {
      "tag": "p",
      "html": "It always has a feel good factor when another agency instructs us to totally rebrand their business, create a new digital environment and trust us with their baby. But this one just hits hard. I've been following Rise at Seven for years and I'm super proud that we were the chosen agency to take Rise to the next level and beyond."
    },
    {
      "tag": "p",
      "html": "Trust me, you're not going to be disappointed when this one launches."
    },
    {
      "tag": "iframe",
      "src": "https://player.vimeo.com/video/1099881540?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
    },
    {
      "tag": "h2",
      "html": "So, what are we even doing?"
    },
    {
      "tag": "p",
      "html": "A complete brand overhaul and new digital environment. But what does that even mean, Andy - spell it out. OK, OK. We're taking the current brand logo and repositioning the business. New colours, new type, new logo, new presentation decks, new social styling, new tone of voice - everything. And on top of that a brand spanking new website that is just 'next level' and more."
    },
    {
      "tag": "p",
      "html": "Rise at Seven are the best in the business at what they do, and they need visuals and digital that perfectly sums up what they do, who they are and who they're targeting. MadeByShape have delivered on it all and we're really close to launching soon."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rose-thumb.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752044442&s=616b3b6b88334e70d6a971e5cdb2699b",
      "alt": "Carrie rose thumb",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rose-thumb.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752044442&s=811346ba097ea98bbb1dc2075e19de40 200w"
    },
    {
      "tag": "h2",
      "html": "A different approach to getting a client?"
    },
    {
      "tag": "p",
      "html": "Not really, I've never changed - I give my honest opinion always - some people listen, some don't. I met Carrie at a networking event and approached her, I said she deserves a better website. She trusted me, we got on from a personal level. It's no deeper than that. If somebody trusts you, they will listen. It also was nice to hear that Carrie has been following MadeByShape for years behind the scenes too, something I didn't know.<br><br>Rise online, on social media, smash it big time. But going to their current website doesn't reflect that. It doesn't show their amazing culture they've created, the visuals are below par (sorry), and they've neglected it. A website (and brand) should be your 24/7 sales tool that represents your business, period. No corners should be cut. Think of how many clients will have decided to go elsewhere with a bad first impression."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=a134b180f28909f87afd6c50ab20260a",
      "alt": "Carrie rosexandy golpys 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=a298081209427dd948f5b35a66b79bb0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=9b49709a2c2702623bf35dea0fdbccb4 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=941093768fdfacf4107ee1a91c8ab0ee 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=26b6f99fa2ac3cbb9326325490732b9d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=868c3f1745fd24343ba4040978776379 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=962a38c9ca9f298a5c9dd4a32a65c158 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=96db6902cbd21e08259dc3e1f1179278 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886233&s=ab1df0fc40d6b7fe24aef5df134baec9",
      "alt": "Andy",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Andy-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886233&s=4b4b1b743a019f0990d313f86541d652 200w"
    },
    {
      "tag": "h2",
      "html": "When is it going live?"
    },
    {
      "tag": "p",
      "html": "Soon, really soon. This is part one of the interview - there's a part two coming out soon, along with lots of social content. Keep your eyes peeled across LinkedIn and Instagram across my channels (Andy Golpys) and Carrie Rose, as well as the business accounts MadeByShape, and Rise at Seven."
    },
    {
      "tag": "p",
      "html": "Go and checkout the <a href=\"https://riseatseven.com/\">Rise at Seven</a> current website now to see the difference before the new one goes live."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=eb7ab5e600a4ff33b2682cb57a76ed22",
      "alt": "Carrie rosexandy golpys 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=567d49816e04f5156dc5e61e6e5dea65 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=c3161727e1a346a114cf976e82c7dfd9 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=20245eda7a23f4e1f730bd35030dd6cf 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=97c7b9f2fd7c171015d32d0fa9190161 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=69bf7b571feccecea2cb3fa243c3826c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=387c03228949b0261290bb692ff8c20d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=b51260d29e3ef95bb3dc6f888c861ab2 2000w"
    }
  ],
  "why-ecommerce-is-the-future-of-retail": [
    {
      "tag": "p",
      "html": "Why go eCommerce and is it essential for your business? How can your shop thrive in 2021 and beyond?"
    },
    {
      "tag": "p",
      "html": "eCommerce is at an all-time high because of lockdowns, travel bans and shop closures during 2020. This boom is not only happening for the younger generation, older generations are now turning to eCommerce to keep up with the competition and market."
    },
    {
      "tag": "h2",
      "html": "<strong>The benefits of an eCommerce site</strong>"
    },
    {
      "tag": "p",
      "html": "Having an online presence in the modern-day is a must for any company, and eCommerce has always been a great way to sell products to a large number of people. There are a wide variety of benefits to an <a href=\"https://madebyshape.co.uk/ecommerce/\">eCommerce website</a>. Unlike a physical store which is restricted to one location and smaller target audience, coupled with the bills and costs associated with a brick and mortar store. An eCommerce shop can target a large audience and will bring in customers from all around the world. All maintained from the comfort of your own home."
    },
    {
      "tag": "p",
      "html": "You can also reach a larger audience online through <a href=\"https://madebyshape.co.uk/search-engine-optimisation/\">search engine visibility</a>. More people are using computers and especially tablets/phones to shop online. Thanks to integrated SEO it is much easier for your target audience to find and locate not only your store but quickly locate exactly what product they are after. Also, due to this level of accessibility, you will have a higher checkout rate. Overall, this will result in bigger and better sales. It is also very easy for the customer to shop online. With just a few clicks they can find your online shop, choose a product and checkout, all without leaving the house."
    },
    {
      "tag": "p",
      "html": "Another great benefit is that you can sell products online 24 hours a day, 7 days a week. It's really convenient for the customer and it doesn't matter which time zone you're in. You also don't have to worry about the scale of your shop, you can sell as little or as many items that suits you. The running cost of an eCommerce operation is far more scalable than operating a shop on a high street or in a retail park."
    },
    {
      "tag": "p",
      "html": "Selling online is also financially better. It is as little as £21 a month for a <a href=\"https://madebyshape.co.uk/shopify/\">Shopify</a> site, unlike retail space which can be somewhere like Manchester at £1,545 or London at £14,355 annual cost per square metre. Coupled with staff, utility bills, taxes and maintenance. Running an online shop can be orders of magnitude cheaper."
    },
    {
      "tag": "p",
      "html": "Overall having an eCommerce site is not only easier and cheaper but you are also more likely to get higher revenue and reach your target audience."
    },
    {
      "tag": "h2",
      "html": "<strong>eCommerce in 2020 pandemic</strong>"
    },
    {
      "tag": "p",
      "html": "2020 has been a crazy year, with coronavirus affecting businesses big and small. One of the main businesses that have been hit hard is retail, who have had to largely close because of lockdown, for several weeks and on multiple occasions. If these shops only income was through their physical store, their business would be desecrated and many have had to shut down because of it."
    },
    {
      "tag": "p",
      "html": "It is this reason why a lot of stores have turned to operating an eCommerce website. Well-known stores have supplemented their businesses with an online store. With some to massive levels of success due to the majority of the population not being able to leave the house and spend their money elsewhere."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=c5bb0148751ddfe3f204b19e16272cb0",
      "alt": "Logos stats",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=6c626c482486cf1be16f1f544c9840f3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=8a9b8682dfd91056b344b5893aa56830 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=2cf828322bb7fc19e950b97fdf752010 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=ab94b61c933326342c3eb7acff368fd9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=1d28b72aefd66c9473c03b2dd65a3910 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=517d23bf7dae48d52bab3635c8ebd98f 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=a209869c8fba41c4a6e664d2c1fa415e 2000w"
    },
    {
      "tag": "p",
      "html": "Stats soured from <a href=\"https://www.ft.com/content/844ed28c-8074-4856-bde0-20f3bf4cd8f0\">Financial Times</a>"
    },
    {
      "tag": "p",
      "html": "Such well-known companies like Amazon, Apple and JD.com have been benefiting from people shopping online and not being able to leave the house."
    },
    {
      "tag": "h3",
      "html": "Amazon"
    },
    {
      "tag": "p",
      "html": "During the third quarter of 2020, Amazon generated total <a href=\"https://www.statista.com/statistics/273963/quarterly-revenue-of-amazoncom/#:~:text=During%20the%20third%20quarter%20of,the%20same%20quarter%20of%202019.\">net sales of almost $96.15 billion</a>, surpassing the $69.98 billion in the same quarter of 2019."
    },
    {
      "tag": "h3",
      "html": "Apple"
    },
    {
      "tag": "p",
      "html": "Even though Apple had to close 500 stores around the world, their revenues in the opening quarter were strong thanks to robust online sales. They managed to rake in <a href=\"https://www.ft.com/content/844ed28c-8074-4856-bde0-20f3bf4cd8f0\">$58.3bn in revenue</a> in the March quarter."
    },
    {
      "tag": "h3",
      "html": "JD.com"
    },
    {
      "tag": "p",
      "html": "When China’s lockdown hit in late January, JD.com was the only eCommerce player reliably delivering packages. Ryan McMorrow said shares jumped <a href=\"https://www.ft.com/content/844ed28c-8074-4856-bde0-20f3bf4cd8f0\">almost 6% on its trading</a> debut in Hong Kong on June 18."
    },
    {
      "tag": "h3",
      "html": "Shopify"
    },
    {
      "tag": "p",
      "html": "Another company to benefit from the pandemic was Shopify. Because businesses had to close their stores they had to turn to alternative ways like eCommerce. Their total revenue in the first quarter was $470.0 million, a <a href=\"https://news.shopify.com/shopify-announces-first-quarter-2020-financial-results\">47% increase</a> from the comparable quarter in 2019."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=b12a030f9b982ce9de6da03c61033b9e",
      "alt": "Ecommerce graph",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=2f7203067154eb7e88bcd15d2473bfb8 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=b76566c4f5163ccdc5f976348e6628f8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=fc2c296a345d51fe4f07ecc6edc1959a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=de85c1f9f4205ec435bf4ad89e334ab5 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=4ec152a823ba545ed244217e7eeb9803 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=065bef06cd2399be0591e6bfbbe71f01 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=7f04c61820d6db1fe99a650194035b99 2000w"
    },
    {
      "tag": "p",
      "html": "Image credit: Shopify, sourced from <a href=\"https://www.mckinsey.com/business-functions/strategy-and-corporate-finance/our-insights/five-fifty-the-quickening\">McKinsey</a>"
    },
    {
      "tag": "h2",
      "html": "<strong>eCommerce websites that have performed well during 2020</strong>"
    },
    {
      "tag": "p",
      "html": "During the last decade, eCommerce has become more than just a simple online catalogue. They have become a full-time business revenue. Here are a few eCommerce sites that MadeByShape have developed and have succeeded during 2020"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=ebc2a10079b10db43e01a4f05e65834a",
      "alt": "Painters world graph",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=674e0de9d7f6d3e153bfee0d789124a4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=e52bc904955064f1625a004bb11a7452 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=65ee76cb43f0c849abd899618c17ec57 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=83710a9d81f4be12a51aeae3376a2e25 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=524c3ce4a01d55f019c34bfe922a5b99 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=ea9810b65f5796f59069bc1d4d680fc2 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=6a6c9a402393b040966980c4d2c8a1b0 2000w"
    },
    {
      "tag": "p",
      "html": "Painters World From MadeByShape"
    },
    {
      "tag": "h3",
      "html": "Painters World"
    },
    {
      "tag": "p",
      "html": "DIY shops have boomed in 2020. Due to lockdown and being furloughed during COVID-19, a lot of people were stuck at home with nothing to do, so naturally, they decided to buy DIY materials to vamp up their homes and gardens. <a href=\"https://paintersworld.co.uk/\">Painters World</a> has been very successful with their eCommerce site selling paint and painting tools. January 2020 they had 465 orders and then during peak lockdown in April 2020, it shot up to 3,824 orders. That's 9 times increase from the first month of the year."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=785fb022f637b8abc502c6b7a466d9ef",
      "alt": "Mysa graph",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=6896c5143552ee53b71e45bb4e21a263 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=c52be36a0ab438343d0f9fb7837ea759 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=4717a75dda2799c505f9acd38833610e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=9d63594f70e7386e930835bcd181fa76 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=ddc63f65082ae3c636596b66de730656 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=b1964057b42e2a122ba10a48839f0254 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=7499eb46be13a7b98e4c758013cfb35c 2000w"
    },
    {
      "tag": "h3",
      "html": "Mysa Skincare"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://mysa-skincare.com/\">Mysa Skincare</a> is a small independent salon that sells natural and beautiful skincare products. Previously they only sold these products in store but because of 2020 lockdowns, they decided to launch an online store and are very pleased with the results. In the first month, they sold 62 products and nearly sold out of all their stock. That is 6 times as many as they would sell in the store."
    },
    {
      "tag": "p",
      "html": "Jess the founder of Mysa Skincare told us \"<em>Having the new website has made such a great impact on sales. It has allowed me to really gain a wider audience around the UK and has been a great promotion for the products.</em>\"."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=b9b26d0c4aefba7eb8d2dc0f2a038cea",
      "alt": "Riley graph copy",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=cc381bedd840fa458edf5c5b5b85e7fa 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=07b2b52dd69fe0f8b84ab1d9c607bb8c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=357066f34c098edc3e7e1639e1c83b24 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=b2f62eb691c0cac8fc6286f8002580e9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=f4cebebe92687b5c4b525a4298354b39 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=81632e4cb906ee1c7077365aac451a1d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-graph-copy.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285112&s=4eabe117d3f48b8d95b66346cf9b969d 2000w"
    },
    {
      "tag": "p",
      "html": "Riley Studio From MadeByShape"
    },
    {
      "tag": "h3",
      "html": "Riley Studio"
    },
    {
      "tag": "p",
      "html": "One of our sites that has seen an increase in sales during 2020 was <a href=\"https://riley.studio/\">Riley Studio</a>. They sell sustainable clothing and accessories. All their revenue come from their eCommerce site. In 2019 they had 353 orders and during 2020 they had 665 orders, that is double the amount compared to last year."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=306e909512e89775b2979b02699c9e8a",
      "alt": "Rosebud graph copy",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=cf37a72e15999745b8f6c9c95527f696 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=cc5823aecafe1a560435ad130c872591 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=8e934fdb1e58d64ab1c126af25a5f489 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=61f32182d2e9ec4234e44afaec1ced7c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=598e1690f38f882bf3606fa69328dc0d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=1136288939e3de86a1762a90aaebf0bd 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/rosebud-graph-copy.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608285425&s=fd0b51780347a305d670808192759143 2000w"
    },
    {
      "tag": "p",
      "html": "Rosebud Preserves From MadeByShape"
    },
    {
      "tag": "h3",
      "html": "Rosebud Preserves"
    },
    {
      "tag": "p",
      "html": "Another one of our sites that has seen an increase in sales during 2020 was <a href=\"https://rosebudpreserves.co.uk/\">Rosebud Preserves</a>. They specialise in making preserves like jam and chutney. Their eCommerce site has done really well this year. In 2019 they had 743 orders and during 2020 they had 3,274 orders. That's 4 times as many compared to last year."
    },
    {
      "tag": "h2",
      "html": "<strong>The future of eCommerce in 2021</strong>"
    },
    {
      "tag": "p",
      "html": "No matter how you feel about it. eCommerce is definitely the future for retail and has drastically increased because of COVID-19. Shopify’s <a href=\"https://www.shopify.com/plus/guides/global-ecommerce?itcat=plusblog&amp;itterm=global-ecommerce-statistics\">cumulative data</a> anticipates a 276.9% increase in worldwide eCommerce sales over the most-recently tracked period. Nearly <a href=\"https://www.emarketer.com/content/global-ecommerce-2020\">150 million people shopped online for the first time</a> in 2020, and the number of eCommerce buyers will only continue to rise in 2021 and eCommerce will continue to grow over the next five years. With eCommerce being in such high demand, the market will become more crowded and competitive. Having a simple online catalogue will be seen as a basic requirement for any shop. And the companies looking to go bigger, will have to go even further when advertising their brand."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=be6f4455a84b398ff98f915190fe598f",
      "alt": "Ecommerce graph v2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=c649a5e8f1490ff848a7004b56f7b766 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=5fc04efd34fb3e5b3bcdb647690aaf53 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=e1c648ff20359403b0928551bf6d3a7a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=3b2d9fd9cfd220199a5038f88cc55a57 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=34cee4abb018cb3325808586118ab528 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=fa7a4fefb246d0a628c2a210462a2287 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph-v2.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608132212&s=df577eef9be606568c24cb8dcc956a0f 2000w"
    },
    {
      "tag": "p",
      "html": "Image Credit: Shopify, retail eCommerce sales compound annual growth rate forecast (CAGR), 2020–2024. Sourced from <a href=\"https://www.statista.com/statistics/220177/b2c-e-commerce-sales-cagr-forecast-for-selected-countries/\">Statista</a><a href=\"https://www.shopify.com/plus/guides/global-ecommerce?itcat=plusblog&amp;itterm=how-to-do-smart-global-ecommerce\"></a>"
    },
    {
      "tag": "p",
      "html": "Here at MadeByShape we are here to help you thrive in 2021 and beyond. Going eCommerce could be vital for the growth or survival of your company. <a href=\"https://madebyshape.co.uk/contact/\">Contact</a> our team of eCommerce experts today."
    }
  ],
  "why-every-agency-should-give-their-team-two-weeks-off-at-christmas": [
    {
      "tag": "p",
      "html": "The run-up to Christmas when you work in an agency is no joke. Clients want everything wrapped up before the holidays. Timelines tighten. Expectations go up. You’re juggling final deadlines, last-minute requests, and trying to hit end-of-year goals – all while pretending you’re not one mince pie away from a breakdown 🥧."
    },
    {
      "tag": "p",
      "html": "It’s no surprise, really. Research shows that <a href=\"https://www.instantprint.co.uk/printspiration/be-inspired/burnout-in-the-workplace-causes-signs-and-simple-solutions-for-everyone?utm_source=chatgpt.com\">burnout tends to rise towards the end of the year,</a> when workloads pile up and deadlines stack up. There’s pressure to finish the year strong, deliver great work, and somehow keep spirits high – even if your to-do list says otherwise."
    },
    {
      "tag": "p",
      "html": "But at <a href=\"https://madebyshape.co.uk/\">Shape</a>, we’re lucky. Really lucky."
    },
    {
      "tag": "p",
      "html": "Because having a proper break is part of how we work. We <strong>all</strong> take two full weeks off over Christmas. Phones off, laptops away, Slack on silent. Time to fully switch off, spend time with family and mates, and come back in January with some energy in the tank (and maybe half a stone heavier from all the cheese boards consumed 🧀)"
    },
    {
      "tag": "p",
      "html": "Most places, you're lucky to get a few days here and there – or you end up using your own holiday allowance to piece together a break. At Shape, the two-week shutdown is on top of our annual leave. We get 28 days <em>plus</em> the Christmas break (and that’s not even including bank hols). It’s an unreal perk and every time we mention it to people, they can’t quite believe our job allows us to do this."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=d408a9193e7df03e3729975cdf4aef37",
      "alt": "4 O2 A1461",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=ea7aa75a7e0663bfd46abf741f5d2794 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=01a48aed2bd8fea70eb9bbc535783a5f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=a927bac9c747a3b9e8a7b9349f708e95 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=2dc08ca90cc0253ea5884381a70a2deb 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=40ad31f42076a8977e8274d24df434d6 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=15aed00519ad0adf4d706669d54228ad 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=dd684e67b0df60a649d2b18c187998a7 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=f5c13333cb91fb0ccc9b7257b66c4164",
      "alt": "4 O2 A1166",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=e78c4097663a988fc74978a09d9cd9a4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=26045018165f447d8832f8faa4335fd3 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=314f976496d3a3ce941c6e7da3f1e7b3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=d99102fbdb96b012a9902c25574746b0 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=ce0109c8cda85c8f0872b5e5fc4525c0 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=3015c6816a2e7cc47915f6c379838dfe 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=e8e4b99c56bcf1b358169e0f3ef633d7 2000w"
    },
    {
      "tag": "h2",
      "html": "So Why Do We Get This?"
    },
    {
      "tag": "p",
      "html": "Because Andy and Jason knew from day one that the agency model was broken in places. Too many people feeling burnt out. Too much pressure. Not enough proper time to breathe."
    },
    {
      "tag": "p",
      "html": "As a growing <a href=\"https://madebyshape.co.uk/web-design/\">web design agency</a> and <a href=\"https://madebyshape.co.uk/branding/\">branding agency</a>, they were adamant that they didn’t want to build a business that ran people into the ground just to deliver great work."
    },
    {
      "tag": "p",
      "html": "So they made a call: <em>Shape shuts down over Christmas. </em>That means no emails, no client calls, no work."
    },
    {
      "tag": "p",
      "html": "They wanted us to rest properly, knowing the agency would still be there in January – and that when we come back, we’re happier, and better at what we do. And it works. Every single year."
    },
    {
      "tag": "p",
      "html": "We know that kind of rest is coming, so we want to finish the year strong. November and December were full-on but in a good way – we wrapped up some huge projects we’re super proud of, building all our websites in <a href=\"https://madebyshape.co.uk/craft-cms/\">Craft CMS</a> as usual."
    },
    {
      "tag": "p",
      "html": "Anyway, here’s what the <a href=\"https://madebyshape.co.uk/meet-the-team/\">Shape fam</a> got up to over Christmas 🍷👇"
    },
    {
      "tag": "h2",
      "html": "Andy Golpys"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/andy-golpys/\">Andy</a> spent his Christmas break doing what matters most to him – quality time with his two girls, <a href=\"https://madebyshape.co.uk/about/ruby-jayne/\">Ruby</a> (11) and <a href=\"https://madebyshape.co.uk/about/roxie-rose/\">Roxie</a> (5). Family traditions were in full swing, including consuming lots of traditional Polish cabbage, a festive staple passed down from his grandparents on his dad’s side. It wouldn’t be Christmas without it."
    },
    {
      "tag": "p",
      "html": "There was plenty of family time, party games, and the annual trip to the panto (Peter Pan in Bolton this time). In between all that, Andy was busy getting organised for a house move – all while having to endure <a href=\"https://www.manutd.com/\">Manchester United</a> being the absolute pits. A humbling experience to say the least."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=ae0c952b45c6128cc22ffa68f13ba002",
      "alt": "22512a29 3ecf 40b1 bd44 7750a3755816",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=5856f9886c72a78324c2bda366e0fa67 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=4b807d1f6699da1940ea0b854dd924ec 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=d05c2d2d7e5fd42b2381e94981a17767 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=90838e641021292e39bf64ae6637e342 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=80bfdc26d748c97c83a8428761ad5505 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=fb095617e2adc10ee3c6ac962c17d2b0 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/22512a29-3ecf-40b1-bd44-7750a3755816.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513861&s=092e5a8e8bfd0e82c794a900e2f629fc 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=15df76f38da509c312ebb116b273aaa3",
      "alt": "Ffd87217 913f 410f 9a0a 26fb89412017",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=87c559c108d347ff03705831ab15e4a3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=5881933b37de3d06982d7e91d882bb77 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=85beb0a3dc54d23e8acc0006ef9cb1e7 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=d700a64743222903735586534031c120 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=b40b606b18cf644adc929ed373bb1b75 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=2792302496873f8bc9fa76c18b917a41 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/ffd87217-913f-410f-9a0a-26fb89412017.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513864&s=85430d8b5d0fbd5faef5c04762136f5c 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=92893664cd7486fc00207aa167ee3d07",
      "alt": "406354af f917 4162 b5a0 35631fb88c56",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=afd872199feb6775803bd24e87dda97d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=ca7c0ea713eebba5c30615bf8ddd8330 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=7c91afdd73bf27ea64870c73f820021f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=3ef48f39075fe4bc1ccc03998c2fe784 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=f10e5bed843cd99b550ed070ccef6774 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=6cf32514289ce635ab94f3276f9e636d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/406354af-f917-4162-b5a0-35631fb88c56.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513863&s=07aeaf584872ebc8d7f71bb3a51c5f5c 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=7b31a6bc1d4ef2195fc446c91517247c",
      "alt": "16bcff15 a99c 476f 9bb4 5fd81cb40bb3",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=abc48910a92fbd9f9c46775f30e29abf 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=162affb633f33282788bfc3ec14aef6f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=f7486412cd971822165404083458cd90 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=7d9138ff2b9ca600f38bda5a287ad2be 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=ce05e0ce8422c147bc55abd632c7fdbc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=aafacfb8ded2d8189ac25fa84dc504ab 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/16bcff15-a99c-476f-9bb4-5fd81cb40bb3.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513858&s=755718a10bd1abafd8fbe133f676442a 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=06313ea625e97c9adffbce02632cab14",
      "alt": "97c4b980 fb5d 4984 9f88 f87d9e05b257",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=8f224f101d8f05e28f4d7733b87ddb8a 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=acfed26e8d56f24574810732b05f2f76 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=53d96fef737a9452fa81cf18538311b6 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=55bc86f20711444b180603c6aa5909ee 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=a8ef2d132ced49ccf11a073b8a56b1d4 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=b6efa14af796a4ec6c6422c84a6fc476 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Andy/97c4b980-fb5d-4984-9f88-f87d9e05b257.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523262&s=4e438d2ee1266a30f762455627fb7e5d 2000w"
    },
    {
      "tag": "h2",
      "html": "Jason Mayo"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/jason-mayo/\">Jason</a> had one goal this Christmas – to just <em>relax</em>. And that's exactly what he did. No hosting duties for once, so he could simply turn up, eat, drink, and enjoy the vibes (3kg heavier and he’s not even mad about it 😂). He booked a few cottages near Clitheroe with the fam and was appointed Chief Film Picker – he got some good reviews for this role, apparently."
    },
    {
      "tag": "p",
      "html": "Highlights included taking his nephew on a train ride (he’s <em>obsessed</em> with trains), letting him test out his new balance bike, and getting out on loads of crisp winter dog walks. Things took a bit of a turn when he decided to tackle Pendle Hill at 8am… and somehow went the wrong way.  His legs are still sore🦵."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=88390ef4bf08ce00d988a65d81ae241b",
      "alt": "BF0777 B3 541 F 402 A 8804 B49626 C35120",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=343a15543f6c59ce229bddbd5318b89b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=b9096d9b8d3ec0d137d0db6deabdddc9 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=a556d59f93325fc192cb621fbedd515e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=ef39dd3753bf1732c5f995f2428e6abd 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=993bd9db5b70d968de476370e3197eab 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=add74049be21b4ddfe2e7fbee9f518fe 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/BF0777B3-541F-402A-8804-B49626C35120.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520331&s=24845290567a76e4a468f34b0f4fc954 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=6edb73019cdc0597ae0cbcae42718510",
      "alt": "44 FD44 EA 02 EB 4 D0 D 9 DF7 01 B0 EAE40 D40",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=6ff4b2cbc53b91a6a33f7c935e4f815e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=ebe207954dc4f62a07da640a892f284d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=ce4e061adc854da504fdba76d17d0f6c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=855bb98e0bd1a8d980f60253f5a34249 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=69188fae0d8a616c6d0f066613b8a4f4 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=ad9ec0d833a31b03843a58cb7971ff79 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/44FD44EA-02EB-4D0D-9DF7-01B0EAE40D40.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520319&s=614e109530e3d138db8a452361f67728 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=1eb708ecacf968fb231f7eb49c7663f6",
      "alt": "16 B3122 A 4143 4 C1 C 9 D4 A 140 E76 A46220",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=5046dc6e679b50e398cc476518d7b84b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=fbfc9fdb26a5a1f1bc0f229f716150c2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=9ca86efb744851e06cf8e691b0846ff2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=d17ce25162c1f5105df245deefede784 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=fbecaa57e05d674d8d57e30ed9f605fa 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=e64c143770592a989d8e74b765860f07 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/16B3122A-4143-4C1C-9D4A-140E76A46220.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520310&s=e6b96dbc9af7263236ec88059448d417 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=7a394517561e3e307533c7a0b8dc4376",
      "alt": "0 E812 D06 1003 42 A0 8 FC7 CFE4 DBCAC4 C4",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=07496ed86f6e6e5287e6305d36187554 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=7dcb953f54828135ca4acdf4b67ae715 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=8c5b7c47020c841a55be66a7a5873c34 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=335efc2cb67994da55d607c685cc7b36 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=84ecb221d02ff10468b27a8877ddf6b3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=1d0866fa9e1a98a02589c5d03ddae54c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/0E812D06-1003-42A0-8FC7-CFE4DBCAC4C4.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520295&s=7d4e241b4f734481625d85a9dffea49b 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=ccbe8ab248b58d9097636353a871c76f",
      "alt": "C7 CD9 ABE F903 44 B7 BB05 ABDD7505 EA41",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=1d32fc9a36c6b7c4c237038e777ca679 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=594861f921d6bb4c16152b7b6e6acdc3 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=32a691f890b044069ad3706ab7e69071 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=7d4ce7a3c01b1c52d31596e1e0c60d05 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=6a437b087c8b74335ea7f9bb2b6b1fe9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=4f70a05d86c6571a53dca2cebf71cf08 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jason/C7CD9ABE-F903-44B7-BB05-ABDD7505EA41.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523238&s=61a842b3b84daf3fb4a6b7b044074308 2000w"
    },
    {
      "tag": "h2",
      "html": "Tom Pickering"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/tom-pickering/\">Tom</a> celebrated four years with his partner Katy over tapas at El Gato and cocktails at Arcane – strong anniversary choices, 10/10 date night."
    },
    {
      "tag": "p",
      "html": "He also ticked off a major wedding milestone – buying <em>the</em> shoes he’ll be walking down the aisle in (exciting!). The rest of the break was full of quality family time and looking after his two cheeky monkey nephews. And just when you thought it couldn’t get more wholesome, Tom baked a loaf of sourdough that came out of the oven right as the clock struck midnight on New Year’s Eve. Dedicated or just a bit pis*ed? 🍸 Who knows 🤷‍♀️."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=0ca3143dfe18c91f3e31de15c6593627",
      "alt": "IMG 7056",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=d414a1e0515b41b54cdb0dda14e6f1d5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=2ee11ca9a61309b15bfc07be9e5a72e2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=2ba6c82c0200d6daf5d0d50745df4b10 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=f9595176e5c04b77dfb8984149d85aba 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=3dc465e3a8b704c02071c0ab74fb8578 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=cd961eaa9ae69dea588002dac37154ee 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_7056.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520472&s=6b56c57cc2353e491c527130db351e8e 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=b8d85d7139dabb5694439027507ccbaa",
      "alt": "IMG 6622",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=e419a60d3b7633e1d1cc7fb3dd432c5e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=151e827764e5a337cecb655b153d0e8e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=24d1d9ff40ac7cbefa0e121fda5ddf23 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=8b4e0f8f794f50a8458cf6536a6e0b3b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=53d15664519df45181fdf4327e3c78ee 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=d71a7940ee790e5cd42d70a16043b95a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6622.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520510&s=601823a0dae1521016c5c31c015cc6d7 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=5596f139f01481cdb3c9420ca8607145",
      "alt": "0 FEDB63 D C5 CE 4 D34 99 A8 F0 EB91 C126 C7",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=8e3c47f26ee71ac197ba3272b8f2d661 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=b4e5270ef29ed5b275026cb1129429ab 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=578505f57dfe532bd3babb566ea20b20 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=451c8e9f7831b861714a88206ac47b7f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=445c8e2c1d0eaa3a6e3a25c4e5ae547e 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=a992efb3b6077b5fb3d4de81e4f39189 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/0FEDB63D-C5CE-4D34-99A8-F0EB91C126C7.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520505&s=7f88706e6dd727bbbbe8cef8e874a10f 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=eb42b8d3e2f857f556f3e8107a7d1752",
      "alt": "A95 C9595 4 E88 43 D7 B06 B A0 B96 A28640 B",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=415436df30594f7424657d31bea168d9 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=0fdf89b5a8fbbd6cf1c63e11ac37e93b 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=c71efb8240ffdcde88b56d5d6102d4f2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=f5320cc92159324dbfeb27c8467d65c9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=54d6a2e3cdd9189481bdaedc71039df3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=303c95d1ae320c79c2d25af115e55972 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/A95C9595-4E88-43D7-B06B-A0B96A28640B.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520535&s=9f8ec91ad03c64628544c668abce6a51 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=b8c498153237837bfefa9e3bb03c9002",
      "alt": "2 D7 F5 EEB B86 A 45 C0 BED1 2426 CF4 DCD9 F",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=55f25195fc313518ebc7aa73a72489a0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=8505e36abf42b10d0c15b4b45f82ce5d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=5a6af92d35703257d3d76f0036650ea7 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=eab2ae4442a92116d4a613b4fcd135dc 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=e6281f819022bf35fd966ba79a97b4bf 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=71454679e0f93377b439b3ffdf28c4fe 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/2D7F5EEB-B86A-45C0-BED1-2426CF4DCD9F.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520497&s=4b37e70b0c7c6c01813a56dde14caa68 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=dfccf080f17431837e47702b654ec05d",
      "alt": "IMG 6726",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=1ee860d4ccc43df6cf33568c830bd621 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=4ad6202fef51e6a5255b42c3ad84dd54 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=6ca792ec7443f3e77cec994c9c07454d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=a0434b71f60d601f1b6e614818d8a4f7 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=7f2a12afad2ce5495717235073855f5d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=ff8362bbcee6d66352e6da8cf0f6603f 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Tom/IMG_6726.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520477&s=73cad111e371b3f1aa51d19132ce535f 2000w"
    },
    {
      "tag": "h2",
      "html": "Ella Dawson"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/ella-dawson/\">Ella</a> had a jam-packed break that included hosting a Traitors-themed dinner party – yes, she was Claudia, and yes, the costume included a wig, cloak and dramatic eyeliner. Safe to say we're all a bit obsessed with <em>Traitors</em> at Shape, so an office-themed version might have to happen at some point… 👀"
    },
    {
      "tag": "p",
      "html": "She became an aunty (huge congrats!), visited friends in Harrogate, and somehow celebrated four birthdays in just three days. In between that, she redecorated her bedroom with ‘hotel vibes’ as the brief (smashed it), went on dog walks (some relaxing, some featuring a 7-month-old spaniel with a dead rabbit in its mouth), and got obsessed with Monopoly Deal – thanks to Jay introducing it to her on our Dublin Xmas trip. She then rounded off the break by being ill in bed for a week with what was probably COVID 🤧. Classic."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=6626deccfc1ec6232f24c210279fd03c",
      "alt": "IMG 8743",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=27a7b38e0bb9d72b99580f4b389531eb 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=cc7b9ae6eb3054b9b95883626bfe3b3f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=f3cdeb5ff8ca47cd6a5746e3ee64d667 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=e97e7010ad149ae5c1cfa67fc60238d9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=82a3d40f35c53666a08a822add30eb7b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=2077e6b6883ac3efb8d990b677ea4b0b 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=527d7c200b9e496645e0695962c07d9f 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=8a21056f54ad64044145bcd9cf966c7c",
      "alt": "IMG 8870",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=0bfd28cc837fd4e2c87341d9e75e20b5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=20aa791ecaa9a6a691a41b0236fabfcb 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=c8f02ef8313957d0fe17d73f7bf105c7 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=207819a98756e5e9803b36f835180d64 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=b94b041581fc71cf106627d809cc537d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=c10be0801eadfad3602a9784a3256a1b 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=d7051052359a16491a48c0454e6ce9c9 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=6a93ba514d307eb9732663021a60ceff",
      "alt": "IMG 8824",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=5bb949c190fa987a0b9c622bb73d1116 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=d62a6f77e0d123ee3a89747c097161a9 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=ab103b6494269174817dc9439496e467 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=7a767156d0b938de58c7b06b88195606 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=4e790baa394ba369869a36b4f5f47dbf 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=601a0f5ac5b9daa29d37a2163d09f1f0 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8824_2026-01-27-140938_jmtq.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523007&s=2e33e6758e7c026c4c7bfb687b36623f 2000w"
    },
    {
      "tag": "h2",
      "html": "Jo Edwards"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/jo-edwards/\">Jo</a> started her break with a new tattoo – a strong choice to end the year. Christmas Day was proper chill: Bucks Fizz, a bacon and turkey sandwich to start the day, and then a big festive meal later on. Her partner gave her the ultimate gift – a mushroom bull terrier pot – quite literally the perfect present when your two favourite things in life are mushrooms <em>and</em> bull terriers."
    },
    {
      "tag": "p",
      "html": "She got properly into the festive baking spirit and made a chocolate log, then headed off for a few slow, cosy days in Lytham filled with fresh air, tasty food, and dog walks. Back at home, she finished watching <em>Welcome to Derry</em>, and spent a serious amount of time glued to the sofa with her four-legged pal, Dipper. That’s what Christmas is all about 🛋️"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=59a8444934d64dfab7832df3f481479b",
      "alt": "IMG 6536",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=afc055cba2baf402c81a828b0def7513 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=411d6e782c67d1c7a282e3d578c95901 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=c54842d6be5b632f562cddcba665e230 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=62259eceea55f7f05b225a56a5431605 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=c84f0e0a35c1777f99ffe65448c68cfa 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=b7c899a431f6576a151393042608811b 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6536.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520695&s=7b862a650db8f6f5348e6565301baaac 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=e022059637e8930a934de02a3a8fd669",
      "alt": "IMG 6535",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=87f2546b5d81b7b07f60458e4f5e659b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=759eeadfec2c30343573b8d2a91112fe 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=59616f6046f79c8a0602c74bc87533ef 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=306920e63c018cdc013b194927076236 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=1be8691670fe28e7519fbdc385351ccb 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=83c6c3d65c2818688ee9a80267bd34e3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6535.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520684&s=97c655d7e8a834e97a4088d5654efbde 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=ae0fdd697c82cfc8129a0fbfc16c6f8e",
      "alt": "IMG 6527",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=4e87f73611e0638dc27f1e6d885a68d4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=6ae96589b37ff7dc5ace9bf97134f00d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=7eb7b670ea470f58efbf635598660838 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=741d06d8b776c16f6eb7a24234525384 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=81f5c89296047dde2c7742105632bda1 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=58ba8774c052a2879b7970c4fadf8b94 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6527.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520676&s=5f052dfaf137e72275187aef4a71734c 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=cb829a2c2692664e6f80b41617f1f601",
      "alt": "IMG 6522",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=d3df72e3edb99ce0cbaf8a01ba1bbb29 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=9efb78a8c237e1171f0b3228c943ecff 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=c64d30d93a94fd7442996a38d7fc5a5c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=692149170a855c5a9c3f6ff53b72d272 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=b909d265f91230156d6da8af8225fea6 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=2924d7befc7af8dbf6b9a575c1aba5e7 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6522.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520667&s=cd05bf80f5ffa3407e96e96b33c73663 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=98362857f04ab9e542c2a3d46c04b768",
      "alt": "IMG 6546 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=cdc824a2e68538e3369e87726d7d689b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=c894705a242f60f96e1b60a475ac52e0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=8a4eb718849db7d58ade21fe64757ac8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=e8f95eda2c216ce2d653b6aed29c0fd4 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=5a5fad99f580ad00f2b4286d1bee5c79 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=01aae4fbf45ff36c3712b0741bce1b90 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Jo/IMG_6546-1.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522479&s=a0885864d7264683c7b957ed8aeb52fc 2000w"
    },
    {
      "tag": "h2",
      "html": "Mike Ashurst"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/mike-ashurst/\">Mike</a> spent a lot of time on his bike (no surprise there), but even more time in soft play centres and parks with little Rosie, who turned THREE on Christmas Day – a proper double whammy. Christmas <em>and</em> birthday presents on the same day? It’s only going to get more expensive from here 😅."
    },
    {
      "tag": "p",
      "html": "He took her to the SUPERMASSIVE lights show in Manchester, which was magical, and found out the gender of baby number two at a 4D scan. He also caught up with a mate visiting from Brazil, and made approximately 44,567 visits to Milk Maids for ice cream. Milk Maid’s ice cream is a firm favourite at Shape (IYKYK)."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=84f579e77ececd22982455926e9da826",
      "alt": "2025 12 22 14 52 10",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=5b48e8b9c0acfad65d55265f66f29f29 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=9eef3b81900260cb1ed551f8e83a0798 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=9370a2c1c1b4286bbbfa708720ce914c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=76651eb2fb754467a977055eab317ec1 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=c73dbb25550dbc03e24c1ba0cc93c669 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=2ca15af9001d14115238a517ea63ca7c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-22-14.52.10.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520792&s=5a2e184fe55e10351a682b0b24faab52 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=a2bbe011552a0004fcd6e6f31059a112",
      "alt": "2025 12 25 17 00 23",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=4e4e539103f8c9c3671dec331a238169 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=55726ec2c4688aaceccaaddd779adb86 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=0309f8cc80a26f14ddcfdbcb50dd853c 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=2a740b2aa99c118b6cb33286f57c9341 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=ed6fede7287d1c26e004974f827e0932 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=0702c5657043277059cb18ed43cccc56 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-25-17.00.23.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520800&s=512e106bc1b6c4198e445f99bac1ecce 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=e0063af7b2c7d7a4a943f24d8ae0d5d4",
      "alt": "2025 12 19 15 16 52",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=6f7fb0a9b31c308d1ec496ee41f66270 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=c84d17ea566f620d597d7b4a1de8d3f8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=0e3111b4496c2fed3284adb4b9dad8ae 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=237d42b1c79067032206602fd7c0c01b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=827a13d546f8dccf3a8d45e71f2e7532 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=804e386139da31adc8e019a4df003645 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-19-15.16.52.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520786&s=2180d9bbf61912a3e28b30e0a830cfbf 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=6b51817c9d7f47f873543b9d238c3bac",
      "alt": "2025 12 15 18 14 43",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=818cba302507b0284e35a37cf3d5cfc0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=b8e1b08b409b34fd23b95cea257263e7 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=e0aaba2d1d8cb67eeb345215cef72d04 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=18f9371d008e186c4e5f97329e0d6fbe 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=3d1fae09ccec1fa6d381d16319252fe9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=d47c6f9a24479c41ba0a53485a3dcd04 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-15-18.14.43.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520775&s=2d049e7515f934285ca4d6285f390ac5 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=aefab11ec200d9ec029b3b0a32061079",
      "alt": "2025 12 06 15 32 50",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=868ed399c9adb0184bebebaea69bde63 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=11db856d4648e0b8f5a6660c4f04e215 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=7625334bc1e43893c2858439ec7c5098 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=dffce37ca85fdc72173a406929f13ff6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=5faab8b2011a5350c3d12d2d57626f83 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=67df6c69da4957468c257c0c713ede35 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-06-15.32.50.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521941&s=23debcc9397cec0a207d452fc32f99cc 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=c215ca9ab163cfa5d65ae9789a81dd51",
      "alt": "2025 11 25 09 34 24",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=a7580d0541bc6485e1be199ce113baa3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=53a282749ed2e447e9d341eb0f6a0873 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=b33e2d950dd4cc772a6c181811a50fe4 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=a5807a62958b39d40aa43ecae86424d8 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=5c0cee548b3ef8a66cf152acf78e98bc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=e79b4bb1bc2faa68d096796172bc1a94 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-11-25-09.34.24.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520766&s=ab9f2a506856b565ea5010dbad615a23 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=056ad350d3a2b71eccbf9525864c8d42",
      "alt": "2025 12 13 15 35 39",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=57e911d2ccfe1884665d7bbc7c43f78d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=70310903c1ec1206b29772240cc38a7a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=44e3b0e290211fa117e503c00fc942a0 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=f60db650488f120c3aa06081f7e97e8f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=f404f72b581651ffcae51759a2197a4b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=ce8bb4346e0aa985be4eae815a073d5b 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Mike/2025-12-13-15.35.39_2026-01-27-141734_qwwc.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769523511&s=a526eaa7930c04aa7758314749462a17 2000w"
    },
    {
      "tag": "h2",
      "html": "Nick Kingan"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/nick-kingan/\">Nick</a> went <em>all in</em> on the festive spirit this year – we’re talking three full Christmas dinners, a daft Christmas suit (see below 👀) and enough food to feed a small village. He channelled his inner handyman by trying soldering for the first time and successfully fixed his keyboard. Just as he was riding that high, his TV decided to pack in on Christmas Eve. Great timing."
    },
    {
      "tag": "p",
      "html": "Despite the telly drama, Nick still made the most of it – there was karaoke, quality time with the fam, and scenic strolls with a very tiny dog 🐶."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=06180b4e43980698099cf448032860e6",
      "alt": "Xmas 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=04a742a482ff0673fa1c12c433571910 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=79d9acbc06ee7972eba99cf30ab03cc6 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=3ea1faa0f712d14dafaa05bc519110dc 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=7784d167cbd5439c4342ec3a361636d8 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=0cede36d6b979c0a41abd34da3364f93 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=7b8aed32cb4d67d608b7332407104446 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/xmas-1.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520925&s=b57673bf517c0f17c4599d1f3639d141 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=88b5e3bd852fa7dcf39ed2c5f3e5e4e6",
      "alt": "IMG 3676",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=6f10943a62927e6d68c9a170d692d5a6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=e275c3571db7c4c1ed3f6538ef99e37c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=408dbcd8c32d81059fe960de021696ca 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=8179707d6e5a407157d8cebcbc80791d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=354e81979f9d9a3848a2bdcc13769678 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=2b955700db57ca0fd9c904eb167325e4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3676.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520914&s=0d5bc135b0dd853c7c42f45ff8df3e9e 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=d0044c1ff2f190bee7d6b117d4c9743f",
      "alt": "IMG 3652",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=592ba3362ca16f958867cd630ef0c23d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=7ba9271291e623db45d6fb6db7e7608d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=1d8ec3f75708f8e274c35789e60a32e2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=4142cf6a4b0a2303c52cd3ba99a2b23e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=9c7f44d21611a0833252ff09fa0fa0c4 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=89c73671842b3e5093618c29b1de8248 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3652.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520908&s=6c5e8f5d6d01242de1a9156317788371 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=88b3b34395bd3d24e61494d2300bdedb",
      "alt": "IMG 3577",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=bbc9dde09e2e45d60ae8bd192e34a312 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=18af83036c7d952779f6e4890ae0c2d5 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=6e5f7cf4fba3fce310ef6c510be7467f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=0a8d3f8c935df5e7c46aa84cc219d1ae 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=265c28638d4e12a228dc79140f226563 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=657faef3b9e3965775515c66b0cd3ddf 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/IMG_3577.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520904&s=e75956bf7893cb5a41f618639d86aa76 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=9e99ecde4bd624f105380a961127097d",
      "alt": "Bc171f3e 470d 42b2 b6bc 999bb0b911cf",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=418656d8ddba3136a08b57a86d00eaf9 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=6ede882fb8c5e66b49113f34842264b5 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=7bc2403453e7219aa0eb48533262ec20 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=a407ecc1ee8c176f2c9fced1d1750ce5 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=f58f1384b4c6f0d7752308e88aabafda 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=7c5b26d3a2d4a4c8fe7d07cc39870866 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Nick/bc171f3e-470d-42b2-b6bc-999bb0b911cf.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769520901&s=7266f5b88ed08b8f121ffe803725ba24 2000w"
    },
    {
      "tag": "h2",
      "html": "Joe Buckley"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://madebyshape.co.uk/about/joe-buckley/\">Joe’s</a> Christmas also kicked off with a bit of drama – his car broke down en route to Wales while visiting his grandparents (awful timing). But every cloud has a silver lining… in this case, a <em>Jaguar F-Pace</em>. That was his rental car for the rest of the holidays, and according to Joe, it was absolute class. He’s not thrilled to be back in his usual wheels."
    },
    {
      "tag": "p",
      "html": "As always, Christmas Eve was the big one – a massive annual pub crawl with his mates. The rest of the break was filled with good food, good company, and <em>a lot</em> of eating and drinking with family and friends. United played badly (nothing new there), and he made up for the disappointment with long walks with Dave 🐾 and some life admin – like picking out a new bathroom in the Christmas sales."
    },
    {
      "tag": "p",
      "html": "And now, he’s a sourdough guy. Joe started baking bread over the holidays, thanks to Tom handing him a starter. Tom’s started a bit of a sourdough cult at Shape – we’re fully expecting them to bring a few loaves into the studio at some point 🍞."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=42ebb3966d1ccb07a851bfe292da070e",
      "alt": "IMG 9427 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=8cae90e4f03afe83f0b116472eb4af85 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=ca7ddf54c589019490ec99ea3dd28689 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=194206c67c1ebd85212ec68e48801efc 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=e7e826775fb3cebdf84423f4a267f14c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=7a7b8490d58e892868fe031f51d58d44 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=12d50a51ef2b6e581f7f4a7679495ff0 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9427-2.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521162&s=0f7deb47fa42c3bf52853cd3ee53ac48 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=8ef3a8f8a6c635c5fa95b15c8652b802",
      "alt": "IMG 9374 2 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=f0a1fac2f0d106f0d1641c0b9ff12bb5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=8cd522af9ab8453d625251233df1876e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=079219c7e74be611dc2c74b77c8c6e9f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=6357e28aff2a05847d6cac2c2542b8f6 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=52f9dd48e185db99b016fb0f62d3e034 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=41964a0df249e43e81dab29fb4144784 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9374-2-1.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521151&s=0563b8f9f79883dab6d3ea0f5d0c6cd7 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=cfd72023e0a710de6c96f33f8eadeea7",
      "alt": "IMG 9225 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=3c316af3bf7e1af5c822c135f0ff233b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=e261956e7a8f78920ed74ca481bde55c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=f63593a8890429ddefef6befbb34dacc 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=bc688b072b4023aca42acc28d1a58aaa 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=3e1cf821ea2a94b90d2d498ae400dac7 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=5623a5071e4a2ec81c7322ffa322317f 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9225-2.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522910&s=de5f620ca82a2d6c2999e6126a0a70e7 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=b303db71ddd7666cf5a51bf2fbf7140f",
      "alt": "C1597776 a5c7 4ce5 84cf 87d529fa24f8 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=3c03e891c85d57bbf6312c26975beba0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=ab8959bb1ea9673d1a1afdaf679b62e0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=740565722c0ffd25044427774321b6b9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=eaa32b91e6966a92afaf742f194d64ea 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=9024e8f7809bd6610b561b07fa047473 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=1f850b76582c693fc4ed2f09ec9d9d29 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c1597776-a5c7-4ce5-84cf-87d529fa24f8-2_2026-01-27-140558_rolk.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522855&s=2cb82e060f93d5d196eac5bac3b24149 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=cb8a627ad2835caaa9858d74c7fdf0da",
      "alt": "31674612 5922 4976 ac62 6e3caa1dba23 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=d989972ee6bc7fec37087821b93c63ee 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=c2a253fc15cf3e2975718f9be909070c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=0a42df2781943e9a6330cac31803ddf6 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=d08fa836b54c4e03ec8a82235b68f290 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=ea457a490019536e1f057b8092daa0bb 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=376e15548c5c2b0cc8d9d1a58993af4a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/31674612-5922-4976-ac62-6e3caa1dba23-2.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521129&s=4cd121561d84e9fb701469782af8985e 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=dd6c32c562e13dd516af50c0cd18ef88",
      "alt": "1dc8202d da3b 47da a341 256af381f178 2 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=a60004b7a2838583e791b9bc0a97db64 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=0141eda2634589852a9f1b9b3d284ee2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=365427fa7ed43312df8df967297093b5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=e342714bb1ad79cf11d070631b6d64d4 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=67c25810dc3297d8cff340e9c3fe7235 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=8ad36d3ec4ce6e85925863d34b3905d2 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/1dc8202d-da3b-47da-a341-256af381f178-2-1.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521128&s=c792132fae3741a5a053ff2e3faf6931 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=7724476a5ed61f1636791095aadb56d3",
      "alt": "C33b4112 d6af 42b4 a33a df4d9106cdd0 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=6bfe9c99eb09044aa3191caab3ce8ff3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=b30dc9bff562b158e236d01292e2188d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=cb79da69acfdccc754f08267681650eb 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=b0c23040b43554383198f14c489e4e1c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=616dddb2dc37cefe4f6f38cfd6bf3270 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=a6f3545e05b6679addf08d3bc2553358 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c33b4112-d6af-42b4-a33a-df4d9106cdd0-2.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522721&s=8920f3b04ae97d07b3704e884b6e1cb7 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=76140e21d4f24ed3035f1bd33ba9f73a",
      "alt": "IMG 9274",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=d3bea1492434741636c781469bcfa877 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=82759d88b28883640c116453af623d5d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=62524966e681352ecf85db2d2a296cd5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=b7822d0d913dbb2c66730a604c744de9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=dc0f8a289729d6166377a29565e761f8 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=936f9bb1ff2df2cf682d1a38a31355a1 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/IMG_9274.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522957&s=30eb951f8a5ba9e83fc1975628b99484 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=2b676fe29843d11240dea7370a9583ba",
      "alt": "C428d6c1 0d3d 4bb9 8641 0670f2938b09 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=cb8d2979f1e9d34f306e6bfdeaef9f0d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=2ebd18ebf0fff732a54f47bfdec32b1f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=03159c07188da4493553223b8f695565 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=7caf85eac7b068547133540efbcd8aaf 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=7d37f88a0a1a126de19cdd89745eaa8f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=910d6aed07312aadd3bad4cf4546d5c2 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Joe/c428d6c1-0d3d-4bb9-8641-0670f2938b09-2.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521132&s=9dd5b0ed9a4589e0dbee0319ba683ef4 2000w"
    },
    {
      "tag": "h2",
      "html": "Kerry Hounslea"
    },
    {
      "tag": "p",
      "html": "And then there’s me ... <a href=\"https://madebyshape.co.uk/about/kerry-hounslea/\">Kerry</a> 👋. I spent a lot of time with friends and family over the holidays. I used to work as a pub manager before Shape, so it's nice to actually be in front of the bar, rather than behind. I celebrated my mate's birthday on Mad Friday and went to Manchester, which was fun. The next day ... not so much 🤢."
    },
    {
      "tag": "p",
      "html": "A few days later, I went out again for what was <em>supposed</em> to be a chilled one – bit of food, a few pints of Guinness in Mulligans, and yet it somehow turned into being out until stupid o’clock in the morning. Standard."
    },
    {
      "tag": "p",
      "html": "Christmas Day was lovely though –  I spent it with the fam. My mum somehow managed to break her wrist a few weeks before (convenient timing, Mum 😉), so it was down to my dad and me to cook. Pretty sure we smashed it. We played loads of games, laughed a lot, and ate everything in sight. Then rounded off the break with my brother’s birthday, darts night and a cheeky 2-0 win for Everton vs Forest. Up the Toffees 💙"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=bd98db3811071e5700f058a7c1f9fd4c",
      "alt": "IMG 2476",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=33d6f79f7b5d983543c0fa3bd154ae16 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=52fccd7541a2ce7994053ea0ade913c2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=0a29d7f9886df7ac52975527681cfe1b 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=e712877a8e831ade900923c50c4e287e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=716e6c75cae8da14f002f4d49bd5fdbc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=285a413ac7573a993dbd11b0c6a9b0de 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2476.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521613&s=a520d563e979a3ec61ccc09fd58f8204 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=5aec23c8261996966be7556d54f27736",
      "alt": "IMG 2497",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=6239350fa0e421eb90f4af4f0936437d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=1e52581e36bc191770c684f7809aa266 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=76515d079631781472cefdecde7a4483 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=55d3eeb483d039a39e0deef634b3f3cc 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=6efba2f1ccff4a3b77e593738f0c72c9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=96476bac932a0b3218413ea918511abd 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2497.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521601&s=54c7c90dff72c6e2cbfb93794633f417 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=3d200ba35e3d3f29bfd4447ac573b556",
      "alt": "IMG 2775",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=d04b787876db6c3c56366e3a29280a33 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=c56ff252ee9bc20ebe0820c0c5e3aeef 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=8a5e27dc5c1ea1d0187d01543c90f7ba 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=3b762effb39de25a2fbb0c8bd6610166 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=757864e78ab5a74efc1cc3f685192bc2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=1a6cfb5b88efd2141845a8a378add50f 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2775.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521564&s=831db6ed941f1c0cd89014966db097eb 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=87886eaf6f87ac449ed8d918139be0b0",
      "alt": "IMG 2903",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=9467b13c3ab456305aa1a1025136e0c6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=046e7d2e4e077a8e7481ac12f1b5c1ec 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=66afb44ff36d55269f990342178b0db9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=fcb3284bb3986bb00dbc462cebd6f48c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=15c580a0754735904a8a652459bebd61 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=66aa2b17e91dbe2cc88765284acae450 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2903.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521560&s=18fef31b11a50c67a7323efb8cdfbbcb 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=e5199e65360709c0d314f9feba26d5b0",
      "alt": "IMG 8210",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=251e3489c46a9e11eeda0e95180ce5b9 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=b5bf674fbaac793998c3682546889158 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=5d4832a6a4b7ab34eb4a6d60992ddf9e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=732c13436b3ad437244f027b2ef401ee 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=66bd7a4556c965b0c41ecb5c1efb29d2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=2baefca200d5101c5d9ad3db56b83cf3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_8210.JPG?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521490&s=416b1c2553871fb378957678d19c25ae 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=6e0bbdf660bce55064386c9c03adf7c3",
      "alt": "IMG 2654 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=08c2011b034e93974d32f66cae286560 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=82d58ed93667b1cb2f67967ac0e72f47 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=30bd59c5f1f98d0c94b1b1b4458a0d90 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=ad86aa2754228ecd4be0153ab937e26d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=c546756190e947a44d610474f003d70e 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=f42f0ce68ff251b06082553253b847f4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Kerry/IMG_2654-2.HEIC?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769521386&s=ee30d658a0c1241a8c034ebfbb58d2c9 2000w"
    },
    {
      "tag": "h2",
      "html": "So… Why Should Every Agency Do This?"
    },
    {
      "tag": "p",
      "html": "Because rest is something we all need every now and then. Christmas is meant to be a time where we get to enjoy those moments. Where we get to spend <strong>quality</strong> time with our family and friends. Life is short and work shouldn’t be your <strong>whole</strong> life."
    },
    {
      "tag": "p",
      "html": "Giving your team real time off to recharge shows you trust them. It shows you care about <em>your team</em>, not just output. And people who feel looked after tend to do their best work. That’s exactly the <a href=\"https://madebyshape.co.uk/culture/\">culture</a> we have at Shape."
    },
    {
      "tag": "p",
      "html": "We don’t take this break for granted at all and it’s one of the many reasons we love working here."
    },
    {
      "tag": "p",
      "html": "Massive shoutout to Andy and Jason for making this happen every year – you don’t just bang on about work-life balance, you actually back it up."
    },
    {
      "tag": "p",
      "html": "Little note to Andy and Jason👇:"
    },
    {
      "tag": "p",
      "html": "Consider this our formal request to <strong>never </strong>change this perk. Cheers 🥂"
    }
  ],
  "why-havent-we-upscaled-our-web-design-business": [
    {
      "tag": "h2",
      "html": "MadeByShape is 13 years old in 2023, so why are we a team of 19 staff, and decided not to have a team of 50+?"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76",
      "alt": "Jason going through website wireframes at MadeByShape",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=652965670e22250727215cd3135f15c5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=f0d4e39ade17f12084f35e9730cf195a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a81affbc282100b790cbbd7c9e1975e9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=6f4c38996ac4cb3a24dba16685553437 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a1b8d793678c9402bf16e279a7e5a20c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=1b694876da2165790b9e1303cd1eef17 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=b08cd6e5f8c600923b6fddb80777708b 2000w"
    },
    {
      "tag": "h2",
      "html": "Over the years, we have steadily grown in terms of team members. Right now, we are a digital agency with 19 staff. But I get asked every now and then questions like (or make statements like):"
    },
    {
      "tag": "h3",
      "html": "More staff, doesn’t mean more profit."
    },
    {
      "tag": "p",
      "html": "I personally know friends who have upscaled their business to take on more staff, with the intention of taking on more work. But this didn’t work out for them, and then it became a problem. You have more staff, more wages, more stress, more pressure to get work in and feed mouths. I know 1 guy who had to put a 3 year strategy in place to go BACK to where he originally was. He had a team of 12, that went to 40 and then it took him 3 years to get back down to 12 organically. WOW."
    },
    {
      "tag": "p",
      "html": "Having more staff gives you the capabilities to take on more work, and produce more profit, but it’s not guaranteed. Many factors come in to play, for example; having more staff not only means more wages, it means expenses will go up. Having more staff doesn’t necessarily mean that work will be completed in a timely manner - client factors can still come in, and then do you need to hire extra project managers to manage your team and your increased number of clients?! I know first hand from other businessmen/businesswomen that bad experiences for them have resulted in more work but less profit, and if you're not looking to sell the business - what is the benefit in this strategy?"
    },
    {
      "tag": "h3",
      "html": "Team chemistry"
    },
    {
      "tag": "p",
      "html": "This is SO important to us here at <a href=\"https://madebyshape.co.uk/\">MadeByShape</a>. Over the years we have taken time, we have employed the right candidate and heavily considered each decision. I wrote a separate article if you want to read more about <a href=\"https://madebyshape.co.uk/web-design-blog/how-we-recruit-individuals-here-at-madebyshape/\">how we recruit individuals</a>."
    },
    {
      "tag": "p",
      "html": "When upscaling a business, there’s normally a few reasons that led to this decision"
    },
    {
      "tag": "p",
      "html": "• You have recently won more contracts so need more team members to fulfil those orders"
    },
    {
      "tag": "p",
      "html": "• You want to increase size with the intention to make more money/profit"
    },
    {
      "tag": "p",
      "html": "• You have the intention of selling the business, so want to upscale"
    },
    {
      "tag": "p",
      "html": "If you’re looking to increase the size of your team rapidly to aid one of the above, employing the right person is VERY hard. How do you recruit? Through recruitment companies? Straight from Uni? Through your social accounts? Whatever the way, mistakes will be made because decisions are made fast and you end up with a new team of people who have never worked together before. There needs to be a bedding in period and then there’s simple factors like personality. What if a new team member doesn’t like the guy who’s worked there for 5 years. The atmosphere changes and you have a whole new set of problems to deal with."
    },
    {
      "tag": "p",
      "html": "I have met a lot of business owners over the years and everybody says recruitment is the hardest part of running a business. Somebody might be amazing technically, but if they don’t gel with other team members, it affects the business, it affects workflow, it affects results."
    },
    {
      "tag": "p",
      "html": "It’s not impossible, companies have successfully upscaled quickly - but a plan is needed and a strict onboarding strategy needs to be created and adhered to before committing."
    },
    {
      "tag": "h3",
      "html": "Investors and External Connections"
    },
    {
      "tag": "p",
      "html": "I've heard so many sad/bad stories about people getting external investment and then it all going wrong. Whether that be the original losing all shares in the business, the plan not working, the investment didn't get the results they wanted etc etc."
    },
    {
      "tag": "p",
      "html": "Most of the bad stories are surrounded by unrealistic expectations and expecting instant results. We are in an industry that takes time to build a good reputation, projects that take time, and naturally expanding that. We aren't particularly an agency who will cold call brands, or tout for work - we like to show people what we can offer, and use <a href=\"https://madebyshape.co.uk/search-engine-optimisation/\">SEO</a> techniques to put ourselves in a position that clients WANT to work with us. An investor may have a different approach to this. So it's important that if we did ever consider an Investor, they would have to be on board with this plan. We have also never borrowed any money or used credit cards - so our growth of the business is all natural, albeit slower than some other agencies."
    },
    {
      "tag": "h3",
      "html": "A small agency CAN manage big brands"
    },
    {
      "tag": "p",
      "html": "For people to say that a small <a href=\"https://madebyshape.co.uk/\">digital agency</a> can’t attract big brands is ridiculous in my opinion. We have worked with the likes of Blackberry, Selfridges, NHS, L’Occitane etc. Times have changed, 10 years ago bigger brands probably were more cautious about using smaller agencies, unknown agencies or freelancers. But smaller agencies are now gaining much more exposure through various techniques such as <a href=\"https://madebyshape.co.uk/search-engine-optimisation/\">SEO</a>, Awards, and PR. This puts them on the table, and in front of the eyes of decision makers much more often."
    },
    {
      "tag": "p",
      "html": "If a brand looks at an agency portfolio, the ethos, the experience, the location and the costs - they have a decision to make whether they want to work with that digital agency or not. The fact that we have worked with big brands previously poses the questions <em>“Why wouldn’t other big brands trust us?”</em> Maybe they decide not to go with us for cost reasons, maybe it’s because another agency has more experience in a certain industry, but it’s hardly ever because they have a bigger team than us. Yes, big agencies win big contracts like a re-build of an airport website, or a huge database job for the Gov because they have hundreds of developers and that’s needed to complete the job… but they aren’t the projects we are seeking out anyway."
    },
    {
      "tag": "p",
      "html": "We are proud of being a small agency, and we tell each new client that we have 16 staff. We also explain how we manage projects. It starts with myself, I project manage, I deal with the client, discuss direction, manage my team of designers and developers. But the client also has direct access to that particular design and developer working on the job. This gives transparency and a trust factor immediately so that the client understands if they have an issue, they can speak directly to the person working on that project. Not every digital agency works in this way."
    },
    {
      "tag": "p",
      "html": "Workflow and process is important in any project, not just with big brands. We work in a certain way for startup businesses… and that doesn’t change with big brands. Everything is worked on in stages, and sign offs happen at key moments in the project. It’s important to stick to this and not get phased by a big name, more decision makers, a bigger budget etc."
    },
    {
      "tag": "p",
      "html": "Read this article, on why <a href=\"https://madebyshape.co.uk/web-design-blog/why-i-chose-to-work-for-a-small-design-agency/\">Ella decided to work for MadeByShape</a>."
    },
    {
      "tag": "h3",
      "html": "Work smarter, not harder"
    },
    {
      "tag": "p",
      "html": "This is a big topic at the moment on social sites like LinkedIn and Facebook, but I don’t understand why people are making a fuss of it this year… and didn’t consider it 5, 6, 7+ years ago."
    },
    {
      "tag": "p",
      "html": "I admit, when I first started in the industry - I said yes to every project. I worked 24/7 and burnt out <em>(without knowing what that was)</em>, I just powered through. It wasn’t just me that did it, every startup entrepreneur has done it, and will continue to do it. I said yes to every web design enquiry for various reasons…"
    },
    {
      "tag": "p",
      "html": "• I wanted to impress people and show what I could do"
    },
    {
      "tag": "p",
      "html": "• I wanted to expose my name further afield"
    },
    {
      "tag": "p",
      "html": "• If I did a good job, they’d recommend me for more work"
    },
    {
      "tag": "p",
      "html": "• It was financially beneficial"
    },
    {
      "tag": "p",
      "html": "However, there’s a point in time where this needs to change. Whether that be 6 months or 6 years, your business gets to a point where you don’t have to say yes to every enquiry. Right now, we say no to enquiries for various reasons and it works. But working smarter, is not just about the amount of work you have on. It’s a combination of things in my opinion."
    },
    {
      "tag": "p",
      "html": "If you’re stressed and your work isn’t functional - then take a break, whether that be a walk, eating, going to the gym - whatever it is, that hour away from your desk can make your day more productive."
    },
    {
      "tag": "p",
      "html": "<strong>Plan your schedule in advance.</strong> I have a simple structure that has massively helped workflow. Reply to important emails as soon as I wake up, and filter out all the rubbish. Then reply to other emails when I arrive at work at 8:30am. This means that by 9am I can concentrate on other tasks."
    },
    {
      "tag": "p",
      "html": "<strong>Split your day. </strong>Working on the same thing every day, every month will become boring and you will lose interest, so your output won’t be as good - or at least, it won’t be consistent. If you’re a developer, you might think - <em>but I build websites every day, how can I split my day?</em> My advice would be balance projects out with your project manager, if you know you’re working on a big, technical eCommerce site - balance that out with a small restaurant website that is more creative. It keeps you interested in both projects and keeps your brain ticking."
    },
    {
      "tag": "p",
      "html": "<strong>Traffic.</strong> Nobody likes it. Make sure to plan meetings around busy periods, don’t waste time being stuck in traffic. And don't sit in traffic to and from work... what's the point?! Change your working hours to suit you, so it's more productive."
    },
    {
      "tag": "p",
      "html": "<strong>Book holidays.</strong> It sounds simple but I know a lot of people who don’t book holidays then just use them all up at once at the end of the year. If you plan holidays in the diary, you have something to look forward too and it eases your mind when being away from your desk and socially being with other people."
    },
    {
      "tag": "p",
      "html": "<em>Why is this all relevant to scaling up your business?</em> Because if I had 40+ staff, I would be more stressed, I would have more work to do - it would mean that my lifestyle/worklife balance wouldn’t be as I want it to be."
    },
    {
      "tag": "h3",
      "html": "Managing people, managing clients"
    },
    {
      "tag": "p",
      "html": "Right now, it works. I am the person who goes to pitches, meet new clients and deals with the business side of MadeByShape. I also manage projects once they are underway. I like this because I am a Co-Founder, the client gets to meet me, and I will be with them the whole way through the process. I'm not just a salesman that they never see again."
    },
    {
      "tag": "p",
      "html": "In terms of workload, it works. I only accept a certain amount of work per month that is manageable. After this, I let clients know that there will be a wait to fit it in the diary. Being honest is the best way in my opinion, if a client knows they have to wait - they can make a decision to wait or go to another digital agency."
    },
    {
      "tag": "p",
      "html": "From a personal point of view, the size of our team is manageable. I am able to keep on top of every team member and what they are working on, and what the expectations are. This is very important because I'm not always in the studio to physically see what they are doing day-to-day."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=1438fcd5eab13b4a35a61efbdba35c55",
      "alt": "Mike asks a question about a brief",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=952e64e58c17bb15f025cef257a39262 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=6f5dfc9c6bf387f0d4cb90201b501557 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=62ab05e075f443818cf50451fa1f0590 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=f6a8a07adb9e05fa1825506a7496de8f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=275f1eb512ead185a8eb21ca583d31b1 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=80570d58a13c00ea96816b4ecacb55a2 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=1e0ab3ecf5ccd5ce68b83928f9f6540a 2000w"
    },
    {
      "tag": "h3",
      "html": "I used to work at big agencies"
    },
    {
      "tag": "p",
      "html": "I’d also like to add that here at MadeByShape we currently work with big agencies as their digital arm, and I also used to work at big agencies in the UK. Some are very successful, the business model works for them - but it doesn’t work for me. In this article I’m not saying people shouldn’t scale up, I’m just explaining why we haven’t. Our workflow is very productive at the moment, our team is happy, we are a small family of experienced <a href=\"https://madebyshape.co.uk/branding/\">Brand Designers</a>, <a href=\"https://madebyshape.co.uk/web-design/\">Web Designers</a> and <a href=\"https://madebyshape.co.uk/craft-cms/\">Web Developers</a> who offer a great service to clients all over the world. Why change it if it works?"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=b3d4bc2577b412e19fc17d0ee0b6774e",
      "alt": "Andy Golpys smiling whilst playing cards with the MadebyShape team",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=654ceefd87426e9cc740077b9a529d20 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=79d739165fde10538254d59adf11cea8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=2ea21133825b6995a99d6bbe1df91c91 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=ea09cf7281ae64c9b5c59c0843a4aa4c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=9cb6d0953ffcbae86c982a15ffe7f9e5 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=eac1ac35d360df0f7f5eb579535bf200 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=c1b955a758d2706234ef29774faca026 2000w"
    },
    {
      "tag": "h3",
      "html": "We've had offers"
    },
    {
      "tag": "p",
      "html": "People have wanted to purchase MadeByShape, but it's not our business strategy to sell. This is what we enjoy doing, this is what we're good at. I understand some people are in this industry for financial reasons, for business reasons, to upscale and sell - then do something new. But for us, this is a way of life and we love it. To be able to run a successful business in an industry you love, is very rewarding. And to make good money, whilst enjoying working is even better."
    }
  ],
  "why-i-asked-for-work-experience-after-5-years-in-the-industry": [
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=afd7142c5cf0fe5053413ddfd4ad903a",
      "alt": "Joanne Edwards",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=37a17c8f5470940573cd5f1fb75a86a7 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=928c4ec6309f5964a6af2d73689f9c4b 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=aeb87b56f9fbda258a73b91078bc3dd8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=a37fed0e7a2f348c013b70fe549a8558 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=649af144b4e540c4c06cc4c378a0fa4f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=24aaee4355d59c73288cea37b83c0f63 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=03db232da1126217b0b447df1fc1f81c 2000w"
    },
    {
      "tag": "h3",
      "html": "I believe that it doesn't matter what age you are or what your previous experience is, any new opportunity to learn and get involved is a great learning curve."
    },
    {
      "tag": "p",
      "html": "Before I started working at MadeByShape I was a web designer and developer for a small local IT company. I've always been ambitious and hard working, and I love what I do. After 5 years in the industry I didn't feel like I was being used for my full potential and that I'd learnt all I could. I knew it was time to move onto a new and more challenging job."
    },
    {
      "tag": "p",
      "html": "After searching online and looking at award winning sites I came across <a href=\"https://madebyshape.co.uk\">MadeByShape</a>. They were a small, young team who obviously loved what they did and they created amazing functional websites. Unfortunately they weren't hiring anyone at the time but I was still very eager to get in touch and show them my portfolio."
    },
    {
      "tag": "h3",
      "html": "My work experience at MadeByShape"
    },
    {
      "tag": "p",
      "html": "Unlike most companies, <a href=\"https://madebyshape.co.uk/about/andy-golpys\">Andy the co-founder</a> emailed me back straight away and was happy for me to come in for a meeting. He was super friendly and encouraging. He sadly couldn't offer me a job because I lacked experience with <a href=\"https://madebyshape.co.uk/craft-cms\">Craft CMS</a>, but because I was eager to learn and show what I had to offer, Andy was willing to give me 2 weeks work experience."
    },
    {
      "tag": "p",
      "html": "I learnt so much in those 2 weeks and my time there was very productive. It was a great experience and even though those 2 weeks might have been the only time I was there for, they made me feel really welcome and they were happy to help me with anything I got stuck with. I really felt like part of the team."
    },
    {
      "tag": "h3",
      "html": "Working as a female web developer"
    },
    {
      "tag": "p",
      "html": "My whole career life I've worked in a male dominated office and my ideas and thoughts were often dismissed. Not once have I felt this way at MadeByShape and I am very proud to be their first female web developer. It can be a challenging subject to learn but I truly love creating and building websites from scratch. I couldn't recommend this career enough and <a href=\"https://madebyshape.co.uk/web-design-blog/why-arent-there-more-female-web-developers/\">I hope more woman choose web development</a> as a job path."
    },
    {
      "tag": "h3",
      "html": "To the future"
    },
    {
      "tag": "p",
      "html": "I will be voicing my thoughts and opinions on the MadeByShape blog over the coming months. Hopefully it will provide some insight and advice to other developers in a similar position to me. I hope you enjoy listening to my journey on this new career path with the rest of the team in our digital agency."
    }
  ],
  "why-i-chose-to-work-for-a-small-design-agency": [
    {
      "tag": "p",
      "html": "Hello! I'm Ella, Brand Designer here at Shape, I joined just Shape just shy of two years ago now (you can read about that <a href=\"https://madebyshape.co.uk/web-design-blog/ella-dawson-new-brand-designer-at-madebyshape/\">here</a>). When looking for potential jobs prior to joining Shape, I was lucky enough to have been offered jobs from large corporations to in-house designer roles and from other larger design agencies. When entering the world of design, the type of business you work for should be well-considered and I knew Shape being a small agency was a match for me."
    },
    {
      "tag": "p",
      "html": "After gaining invaluable insight and advice from senior designers and directors, it made me truly appreciate smaller agencies and I really began to explore and understand the ins and outs of agency life and how they differentiate from larger agencies. In this article, I'll talk about why I chose to work for a small design agency... and why it's great!"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28",
      "alt": "Shape April 2022 HR 98",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=73e57852d64664f4e963d781017d0a3b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=45c24b61459625d5b5de0448564716c8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=d720f6b65d2866fb0df1f86b6baf2e13 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=a21696d373ba066246af58d5f65d39a7 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=39519baa96f45489125cd83501f0247f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=437c414919ad00bd2138ba2d8697df4d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=aa28206c3f90d6b5ff48d274c0ac1d52 2000w"
    },
    {
      "tag": "p",
      "html": "<strong>The People</strong>"
    },
    {
      "tag": "p",
      "html": "Here at Shape, there are 10 of us. Having a small team means a tighter-knit connection, we're more like a family and we know how to push each other's buttons and can steer clear of that (when necessary). We're all extremely passionate about what we do, therefore, when we all work in one open space in the studio, we get to collaborate and bounce ideas off each other."
    },
    {
      "tag": "p",
      "html": "Being a small team means we're close to all of our clients. Clients speak to the specific designer or developer working on their project creating an open line of communication. This differs from a larger agency where a designer may never even email a client, let alone meet them!"
    },
    {
      "tag": "p",
      "html": "Additionally, the head honcho's (<a href=\"https://madebyshape.co.uk/about/andy-golpys/\">Andy</a> &amp; <a href=\"https://madebyshape.co.uk/about/jason-mayo/\">Jay</a>) have a vested interest in the day-to-day operations and tasks of the agency. I work closely with all the team on my projects and we are truly dedicated to supporting clients and each other. We are all emotionally invested in the success of the agency and I get to learn all aspects of this business, inside and out."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=99780699107be594d969570ebb85b49a",
      "alt": "Shape April 2022 HR 21",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=f18df888710e0738714ceaedf94d872f 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=75258dec40b80c401eab7799a4eb0aa0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=64dd4bcdcc01e354c3f86ff17444f6ae 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=872c9f872d68c0d4882ad3278317e46d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=7a6ee5863b524a8b9b5d1e9357caffd3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=f255076080ecfe8618851bbec12cba11 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=e78019f9ae94caca6c67c2f4fee3b66e 2000w"
    },
    {
      "tag": "p",
      "html": "<strong>The Culture</strong>"
    },
    {
      "tag": "p",
      "html": "This was something that was really important to me in choosing where I'd like to work, not because of the early Friday finishes (I mean that's a bonus) but because of the way of working and approach to work. It's so important to feel comfortable in your work environment and Shape makes that a priority. (The studio is beautiful by the way.)"
    },
    {
      "tag": "p",
      "html": "Even though COVID has put a halt to our nights out and team trips, these also promote communication and camaraderie between team members which is super important for us at Shape. Additionally, with the current climate changing the way of working, I can work from home without having FOMO because we are always connected through Slack and only a zoom away!"
    },
    {
      "tag": "p",
      "html": "The <a href=\"https://madebyshape.co.uk/culture/\">culture</a> at Shape is second to none and anyone lucky enough to experience it, client or team member, consider yourself special."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=45b06c4d8e5190497820e32b05c50666",
      "alt": "Shape April 2022 HR 77",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=f881f23864e60709089107826ee4e355 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=1661edae059b91910194c52afe10f69e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=772272e6a5d312abd22446025f3d2334 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=5dd24144d0cb31657e86f33cd64e8f8e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=dea96d010700341e7c719b558334eb41 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=7e183a5cc2949f834a693c34c5e76d03 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=7fa3f56f75b4acd0a334935a022bca8b 2000w"
    },
    {
      "tag": "p",
      "html": "<strong>The Work</strong>"
    },
    {
      "tag": "p",
      "html": "What people don’t always realise, however, is that small agencies are extremely busy and demanding environments to work in, and when you’re part of a small team, your job requirements go beyond the work you do on screen. Every day is different, and every project presents new challenges."
    },
    {
      "tag": "p",
      "html": "I’m always working on a wide variety of tasks and constantly diversifying my skillset. From branding to web design to content for Shape, all of which keeps me on my toes and allows me to constantly learn new things.  It also encourages working quickly and with enough flexibility to adapt to different project and time management styles to fit the needs of specific clients and projects."
    },
    {
      "tag": "p",
      "html": "When it comes to working at a small agency, one of the advantages is project ownership. I love being able to see a project from start to finish, whether that be a full project, directing a design, or having an influence in its development. Having that responsibility and freedom on a project is one of the most liberating feelings out there!"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=0946d452ef61a73244f850d80a27f3e2",
      "alt": "Shape April 2022 HR 12",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=ad75d48ab1df2168dd26743fc5872e4a 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=80027bdc65ffbcc02a9b6785ad7c0f52 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=27ee40069e8db4c6920fa4869adbb0b5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=528c2d4df13c77a88e28b067c47c1322 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=9cfa4040c6464407f236368d44c37e84 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=95836ee01498c1a6f7cddcafd3e2fc2a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=bced21223de1d433295d80b7980d67a2 2000w"
    },
    {
      "tag": "p",
      "html": "<strong>So?</strong>"
    },
    {
      "tag": "p",
      "html": "With all of this being said, I believe that there are definitely advantages to working for agencies and companies of all shapes and sizes. It is important to note that big agencies were once small too! However, like most agencies that upscale, they have a hard time keeping their cultures intact as they scale."
    },
    {
      "tag": "p",
      "html": "A small agency is absolutely the right fit for me and as I start my career, I find that I’m constantly learning new things here every day. Whether you are just starting out in your career, thinking about making a career change, or even thinking about working with a small agency, just remember not to discount a small agency because of its size. Joining or working with one could be the most interesting and rewarding experience!"
    },
    {
      "tag": "p",
      "html": "ps. MadeByShape are also listed on the <a href=\"https://www.uksmallbusinessdirectory.co.uk/\">UK Business Directory</a> too, win win."
    }
  ],
  "why-i-enjoy-working-at-madebyshape": [
    {
      "tag": "p",
      "html": "Since joining Shape just over 3 years ago as a Graduate from Salford University, There have been a lot of up’s and downs filled with deadlines, client meetings, laughter, and of course a lot of fun. And I wouldn’t change it for anything."
    },
    {
      "tag": "p",
      "html": "Let me give you a small insight into what it’s like to work at Shape, why I love it and the things I get up to."
    },
    {
      "tag": "h3",
      "html": "Work"
    },
    {
      "tag": "p",
      "html": "First things first, the work I get up to.. I have had the privilege to work with some pretty interesting clients at Shape, from big business’ to start ups, I’ve worked on them all. As Shape are a full service <a href=\"https://madebyshape.co.uk/\">digital agency</a>, I tend to work from start to finish on most projects, ranging from Illustration and print based projects to Website User Interface, User Experience and Graphic Design."
    },
    {
      "tag": "h3",
      "html": "Clients"
    },
    {
      "tag": "p",
      "html": "Throughout my time at Shape, I have been lucky enough to work with a variety of clients from multiple different markets.. this keeps things interesting, fresh and exciting. Every job if unique to that client and has it’s own requirements which from a ui/ux  point of view is brilliant. This is exactly the reason I chose this career path, I come to work on a daily basis not knowing what challenges lie ahead, it’s fantastic!<br>Some of my favourite projects are:"
    },
    {
      "tag": "h4",
      "html": "Inside-Out Contracts"
    },
    {
      "tag": "p",
      "html": "InsideOut has been supplying contract furniture to businesses since 1999, and during that time have built up a diverse and enviable client base. Working to a simple ethos which is to create exceptional products delivered with exceptional customer service."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=04bba919c1e029c2451ac76540046f3a",
      "alt": "Insideout 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=5cce361b3fc97e8d982acda9e33ef69f 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=618dded37c98949968823121a95a6846 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=d7c6f1aec1f483ea77d8c6ef9a96708d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=0739a9006d4f30a20afc8ac52914e623 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=413d3f4d834c82ef0f2bf5c8fbd11ccd 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=71476ae688740f5c61d94af0dee38cda 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=38ac48f3a8e9002ff2cbb47e29fe0e11 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=ccdd04ad9d7b3a27a1332660a2fb100f",
      "alt": "Insideout 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=94045fe47295afae90181b124f73267c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=9d57dd0899eb63996c2235eaccc330f9 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=79c32447fe19871508ba874bfec9dc24 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=57d405ba2240e605a8dfef406eddd4dc 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=ab4827f7649461338baf759428f1dd82 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=b2a18ef636c5cea0dce2dd62034bddc4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=3db67a434712eba9b3470e83806fbb98 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=4ceb8db1f063b8015098eed6a4e36b43",
      "alt": "Insideout 3",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=b780105df6a94d4783a998eb906213b1 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=c5891784fcfa0e0ebb787c24dc68c2c1 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=f8d1154de6077993de28b4405b53a0aa 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=1df68250108448ccb50dbaa4b87b25d1 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=7a11e426c1e4e198f8465ef0b265e6d9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=561124ce7b1fc81877061d4515afc25c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=7cc8553923cb82a81cbdbd9660da366f 2000w"
    },
    {
      "tag": "h4",
      "html": "Rachel Bates Interiors"
    },
    {
      "tag": "p",
      "html": "An interior designer which products created are a celebration of amazing collaborations between herself and leading luxury brands, with collections and brands that are exclusive to her online boutique."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=8ffb4d8e7cfe8628f484d359354d2fbc",
      "alt": "Rachel Bates Responsive",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=0d88fd9f9233ba8a49a165f93eb4a018 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=48288949447876c701ae7949c6a48ff2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=7b1b617af80dbc09f574e8521efac811 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=f1c0dc329852dc310912bf115d3a0771 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=9b65714ae9ee7fe1cfdf500260cf72eb 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=334d4f35bc7bbe672ebbaa7c9b1882d9 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=9315d20b6c3a1e653125598266f38b4f 2000w"
    },
    {
      "tag": "h4",
      "html": "RoseBud Preserves"
    },
    {
      "tag": "p",
      "html": "Since 1989 Rosebud have created preserves with the simplest of ingredients, generous quantities and intense natural flavours."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=4c18ef762debf0942b23aa938a0d9795",
      "alt": "Rosebud Responsive",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=125161f983191e80756f3976888f6e37 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=37df6b33a6837d468e3d0202a956f7aa 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=95a9859869dd8e03b5e3533def253756 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=1bc51026aecd48ae8fb1a79fbe9d4dba 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=f4c31a32803a6dc5497ab28f9fb3f4e5 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=1a8ec5c446b3d29a7657072a375277ce 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rosebud-responsive.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751677&s=a9142741470306dbfbe1d4961b937c0e 2000w"
    },
    {
      "tag": "h4",
      "html": "Plough at Lupton"
    },
    {
      "tag": "p",
      "html": "Since 2014 the Ploughs goal has been simple - serve great food and drink in a comfortable and stylish environment with the added advantage of beautiful bedrooms to relax in. Their ethos is simple \"we want everyone to leave happy, and we’ll do our absolute best to make it happen\""
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=f4209ae5bebb463cc7ba563c3079fc45",
      "alt": "Plough At Lupton 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=c4bc0e27edf4ef59dd1f3261a0f8d888 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=047a6fc5f28801d873ab69c7c8b1ddaf 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=5941d0c2c10d79f79bb0656544d2eb0f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=e0ef2d726a3c8db209753a73719abef5 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=fe8fde77c96825886050235eebf8946b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=7109028bc6e4aeb9f445ab47bb93e7be 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Plough-at-Lupton-1.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751682&s=81be8329606bc6ac4a9cacc290025c72 2000w"
    },
    {
      "tag": "h4",
      "html": "Tour Motorhomes"
    },
    {
      "tag": "p",
      "html": "Tour Motorhome Hire has 6 luxury motorhomes for hire in the North of England. Conveniently situated close to Manchester Airport, Manchester Piccadilly Train Station and the major motorway networks."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=64027c2db92fb28398730f288cedd8ab",
      "alt": "Tour Home",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=842f6e9ce73fda33406e4e962f5f04e6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=c2f2b9bf60ee3986058ab208613f1da5 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=039e841a8fe6d2df2ac09d32e5b64f2f 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=2ff1f89ca9a39d0368272c53d157a4df 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=1e1702bce3791ee94f5376b785d3f2da 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=e20d129efba407ee2795213954c07133 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Home.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=66ddfd8a4341bac32a40ba7b80bc2049 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=53cc75836036a6689d1341f3c67fca1b",
      "alt": "Tour Mobile Home",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=3009538e2c936f2cb6592ce7d81b7695 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=671628e6bee3f0f4529ec6f232600268 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=91fe72cf4e8b9eb52b2b60405269ed69 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=da38d1cbfab90713f0eb153873a5402a 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=17c66985d3e8f68c067cec989341f214 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=abb72874616bbb6f5ce90d62d8060596 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751728&s=3dd9c627378478c32f264699adc55133 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=a2eced8f98ed52bc68e0da6408c525cd",
      "alt": "Tour Mobile Home 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=0d9c36061115f5c61c83ded289a50c78 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=2336ef5d52631d5edf97a04e658bf17f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=f7b636dde40ffcdb7709aa5284de8012 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=811ba96c6409ab0bcfa2023ae8a8947e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=e5b65f83b615eded12397c324babe36a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=23d8c92603b677fbcf02c40461324e87 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Tour-Mobile-Home-2.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=87f1b8b59ff617fbd20a17d7db9074b8 2000w"
    },
    {
      "tag": "h3",
      "html": "Environment"
    },
    {
      "tag": "p",
      "html": "The studio environment is pretty unique, the only way to describe it would to be perfect. It’s very laid-back, easy to work with and we often share a laugh and joke with each other between jobs. Dinner is spend playing card games with countless rambling about our personal lives.. time flies here and the days go so quick, we all have the same desire to create the best that we can and strive to make MadeByShape one of the best agencies in the North West... there’s a sort of family feel to the studio, it’s great."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=ffe225cca0ec1a50f1bf604b17e7e47f",
      "alt": "Shape 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=c428aa588f40ee4618d5610e4fd6cde8 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=8ee2e368fa10dd06f9b37479cff98602 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=d902c6f1c3e94eb202195262bef9d5ae 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=19f0c13cc484c126270729fca65e616e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=b54fed627bebf290b66dd251c0c2610f 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=036e79a418b815c5beebebfb981bc2a3 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751690&s=8e1305bb966588fbcbeed37933473442 2000w"
    },
    {
      "tag": "h3",
      "html": "Location"
    },
    {
      "tag": "p",
      "html": "The Location of a Web Design Agency is possibly one of the most under appreciated things in my opinion. I have quite a few friends who work for Agencies in town centres, Manchester, Leeds, Liverpool and there seems to be a common trend amongst them all, the hassle and time it takes to travel to and from work. Most of my friends have to get up at 6am just to get to work for 9, which adds to the stress and fatigue for the day. This sort of regimen is not good for anyone in the Design world, we are here to be creative, to come up with unique ways to sell or advertise brands or products... so to have this huge burden upon our shoulders even before we walk through the front door in the morning, for me is something I am so glad I don’t have. I live a short 20 minute drive or ride away and there is relatively no traffic."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=8d8231057a4fd514fb603360f5a1b426",
      "alt": "Shape 2018 Lr 34",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=75376b62f77aba63711b03456205544c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=844fca8fd8d5aa7baa181404714983d1 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=fdd1f03dbd9282a66516ea3453de2a68 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=64a8cbc93a53c0131ea47c293cde9678 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=5cfd08a5e80edb1a6dba306b59985e5a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=a699c743694acaa97075b33033254b44 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-34.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=34ae2a2762f16cdaab1cb9ad84d11518 2000w"
    },
    {
      "tag": "h3",
      "html": "People"
    },
    {
      "tag": "p",
      "html": "There is a somewhat individual, personal touch here at Shape, due to the size of the studio, we’re not only colleagues but good friends, we often spend time outside of work not only drinking but doing other activities. Tom, Jason and myself are very active cyclists and often spend countless miles chatting and generally enjoying each others company.<br>There is no real ‘boss’ here at Shape, yes.. Andy and Jason own the business but there’s no ‘I’m your boss, you do what I say’ type of feel.. it’s more like we're a bunch of friends with the same goal, to create the best work we can for our clients."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=2ff99ef00d16d9f9c9d2caf6fa2d09e4",
      "alt": "Shape 2018 Lr 96",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=d914a9e7c072712134d4af64268e8794 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=3b2c6c4604cc583c7dc485b42552c7fc 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=c3ce6332dd0b656cf06a5badc138f858 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=19cb3b123ab5c053605dbce8ec608239 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=bc580b1266239de5f6ecd70238afa7ee 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=9ed3db941c1522bc4f3d5f3f42805bfa 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-96.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=8303fe55a58440e8fe81ca18bc835587 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=b474023ccaa5670702592b9d740499bb",
      "alt": "Shape 2018 Lr 110",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=c23579fb997057895f95784b616e501b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=9516d5fb4da21add452b4aefa3f6bd1f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=2a948ba57bca83b2fb81374b6cf149a9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=eaffcac50c30bb969dd3a0b78ddff545 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=c533e40072d08508bb01fe7a723411ad 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=e801c4915137f7cc1adc062de58d1704 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-110.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=694f51000330d535bb3322352ff528bc 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=007e83a57e5fe6e9ea021b71507102fb",
      "alt": "Shape 2018 Lr 115",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=81b25a2055e0179189f2a5a4048e26b8 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=fe8428d7c9c137200fceb76a266a7f9c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=481c31214112c62d0dcad6f1fb9f9a1e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=8023c1b193573fe423b528e0731d0a66 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=65f8a2c680cfed8c69553f859c9ed785 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=8105363bf52067392b4d37d4c0b955aa 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-115.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=9949333e4e1ff93a8be0300f68d07e2b 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=d2b114444ea4d6eb0f8e935b765a3423",
      "alt": "Shape 2018 Lr 125",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=fb430ba8618a59d75fe7b73058ef7a71 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=f3c4efc24e555ceee0e5701b9efdbf63 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=22865e0e0cb11ef74f2a8a61c2b84610 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=4b0562562679a570bedef5e4800836de 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=abbb85d09b52706f2445622a748f4144 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=f7eea63bcb01cf83dd2bee76acf6cb43 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-125.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=9eb4ed3d89b7177c8f7574f99d01f20c 2000w"
    }
  ],
  "why-is-our-concept-conversion-rate-so-high": [
    {
      "tag": "p",
      "html": "Here at Shape we set the bar high in terms of work output, and look to create awesome relationships with every client from the get go. But why is our web design concept rate so high? Let's take a look at some elements of the process..."
    },
    {
      "tag": "p",
      "html": "Let's imagine the project has been explained. The requirements are understood. The budget has been set. What happens next?"
    },
    {
      "tag": "p",
      "html": "<u>First we talk.</u>"
    },
    {
      "tag": "p",
      "html": "It's important to understand what the clients expectations are. What they personally like in terms of design and development. And what they perceive to their brand to be in at least 12 months time."
    },
    {
      "tag": "p",
      "html": "The biggest factor to understand is how the client digests current trends. Sometimes new features, approaches, creativity and change can be too much for some clients. Everybody is different and it's important to understand that design is about opinion. A website should not only target the audience, it should reflect the brand ethos and personality. And the company director should be proud to show it to friends, family and clientele."
    },
    {
      "tag": "p",
      "html": "Once we've got a good idea of what the clients perceives to be 'good design'. We jump straight into references..."
    },
    {
      "tag": "p",
      "html": "<u>So, what are references?</u>"
    },
    {
      "tag": "p",
      "html": "We show the client websites that are relevant to the project. Not necessarily by industry or sector, but by specific items whether that be in design, development or usability. For example: we may show a website that uses a nice animation, or has an usual navigation system, or a specific choice of font. We explain our thinking behind each website and just listen to the clients feedback. Whether they like all the references, some, or none at all - this is very important in terms of web design process."
    },
    {
      "tag": "p",
      "html": "This is still a discussion, and can last as long or as little time until both parties are happy with the direction in which the project is going."
    },
    {
      "tag": "img",
      "src": "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/Screen_Shot_2017-03-28_at_14.11.02.png",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<u>Let's design.</u>"
    },
    {
      "tag": "p",
      "html": "Knowing the brief, the requirements, the expectations, and the clients opinions surrounding web design and brand perceptions... we can finally open photoshop and start to design."
    },
    {
      "tag": "p",
      "html": "We design 2 or 3 pages based on the brief (sometimes taking context from their existing site) and use InVision to present to clients who prefer to see something immediate or who are further afield (we have clients all over the world)."
    },
    {
      "tag": "p",
      "html": "Some clients prefer to meet face to face and discuss the concept so that myself or one of my team can explain their thinking. We'd prefer this approach but realise it's not always possible and some clients prefer to work in different ways."
    },
    {
      "tag": "p",
      "html": "Once the concept has been delivered, we talk again, getting an initial reaction to the design, the theory behind it and how well we've executed the brief."
    },
    {
      "tag": "p",
      "html": "At this stage the client is able to make as many changes as they wish until happy. Or tell me they hate it and want me to start again. But in the 12 years I've been a designer, this has only happened a couple of times and that's probably my fault for skipping the references phase."
    },
    {
      "tag": "p",
      "html": "So on the whole, the majority of our concepts get signed off first time, sometimes with no changes, others with minor tweaks. This all comes down to the preparation and time spent with the client asking questions and understanding their thinking before baffling their brains with current trends, UX theories and technical jargon. I find that most of the technical stuff can be explained to the client at the concept presentation, rather than in the research stage."
    },
    {
      "tag": "p",
      "html": "Long may this continue and thanks to all our clients for being so bloody lovely."
    },
    {
      "tag": "p",
      "html": "To view our latest please <a href=\"https://dribbble.com/madebyshape\">visit our Dribbble account.</a>"
    }
  ],
  "why-our-studio-just-outside-of-manchester-works-for-us": [
    {
      "tag": "p",
      "html": "Hi, I'm <a href=\"https://madebyshape.co.uk/about/andy-golpys/\">Andy Golpys</a>, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I produced work for individuals, small businesses, friends, family and for graphic / web design agencies. These were all located in the North West of England, but the majority of the agencies were in Manchester city centre."
    },
    {
      "tag": "p",
      "html": "Within this blog post, I’d like to cover some positives and negatives of my experiences surrounding working in such a busy city as Manchester is. And why those experiences has led MadeByShape to having a studio just 15 minutes away from the hustle and bustle."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=1861d3df9f055dd8f7de67d7597fc3d1",
      "alt": "Close up of Andy smiling",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=7c2d4350782617059b511d883ebca6e6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=fd10b8ea0d1d08b2e2b1e93f34489186 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=5d5c92ff02a41af0c347ef95b8a85f92 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=c2c86722ea55dfc0a7d66c4154084917 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=53e98d352d07b43236cf98e6e83915b7 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=5064d26118d710e332803571b2668c32 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=96285adfce12b05fedd15d1996bd94be 2000w"
    },
    {
      "tag": "h2",
      "html": "Introduction"
    },
    {
      "tag": "p",
      "html": "As a Freelance Web Designer, I either spent full days in agency offices, went to University, or worked from home. My days were split and this lifestyle was great for a few reasons…"
    },
    {
      "tag": "ul",
      "items": [
        "I was young, enthusiastic and wanted to work all hours to get my name out there. I soaked up every bit of advice and wanted to impress people (probably too much).",
        "I wasn’t travelling into the city centre every day, so this commute was acceptable. My days were broken up and my production flow was good. Emails in the morning, design work or university in the day, development and research in the evenings.",
        "There wasn’t as many agencies in Manchester as there is now.",
        "I never had to do client meetings for agencies, I simply turned up for work at 9am and left at 5pm. Giving me a full days work to get on with the design work."
      ]
    },
    {
      "tag": "h2",
      "html": "Let's create a Web Design&nbsp;Agency"
    },
    {
      "tag": "p",
      "html": "If I skip a few years to the point were Myself and <a href=\"https://madebyshape.co.uk/about/jason-mayo/\">Jason</a> decided to create a web design agency ourselves, MadeByShape, our thought process was different. We had to create awareness of our new brand to bigger companies and attract new clients. We could no longer rely on my network connections to give constant work for a growing agency. Referrals are great - but they shouldn't be your sole income of enquiries - it's not sustainable. We’d been working from our separate homes for a few years as 2 freelancers working together. Now that we wanted to create an agency, that changed our thought process to the following:"
    },
    {
      "tag": "ul",
      "items": [
        "We need a studio where we can work, and where clients can come too meet us.",
        "It needs to be in Manchester, so we can connect with our businesses in the city, and people can walk past and see our studio.",
        "We need a space we can grow into when we hire more staff.",
        "A studio makes us look bigger, better and more professional."
      ]
    },
    {
      "tag": "p",
      "html": "Which out of the above do you think caused us problems? I bet you can guess, especially with the title of this blog post. Yes, it’s the fact that we ‘thought’ we needed to be in Manchester city centre. When in fact, we didn’t, and we still don’t."
    },
    {
      "tag": "p",
      "html": "Some people could argue for the benefits, and I understand some of them. But for us as a company, and how we operate - it simply doesn’t work. For starters, the commute wastes at least 3 hours of my time each day (we are only 12 miles away). I was getting into work feeling stressed before I’d even opened my computer. So as we grew and hired staff, I didn’t want to be stressed, and I didn’t want my staff to be stressed. So now that we are in a convenient location - all my staff drive away from traffic and feel fresh on arrival at work."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=ac16665782a2e038a7845727e58f92ba",
      "alt": "Andy sketching ideas during a meeting",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=2330c793bf925a9b8c5488790cfd0284 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=5fd109e5c75c6f36f2a31d7cf0467f9b 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=643fa467f94aab34805971f3c8b7b3ad 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=73bfb1894c7395afaa6148aa68e0225d 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=c0975d4ca7ece1a4de9d56ce14bd1319 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=3e45bfcd284d4aa225102d0a4a1418c0 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=ac6b84c90d7ea0559f7f15a2a19827d1 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=58842f155ab29193ce0dcf10dd219c38",
      "alt": "Andrew fixes a football print in the meeting room at MadeByShape",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=ef417d70d1cab7f21ddb760b9b8b9996 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=fadc3aba595d931014b22d2af4e804b4 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=55c50203660d80760b9cf90959853967 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=066cf860e1050ef3bdd6e1b777f1c531 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=c8ec95d6bc440657ec48a209624a9d53 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=126b0ad506829798a172b2c819fd1dba 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=e7641be43ffa2b04c71542fd7c61f400 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46",
      "alt": "Kirsty checks social media during her lunch break",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=57e46554dbf9feb13fda3571488e344d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=a5bfb56355a3c047afa597cce5c13705 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5c3e2ef5adfbcb9f9268cfb6b07cac87 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=62555e7e7f38338f73976f1c1bbf8a2c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=76fb647c6b1051270f9f20eea03cb066 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=d25d40daa1367fb67f3caa0943046499 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=56726ed2753f9ff92c80928f499ee2a6 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=13a2491070c83868e8889cafee4ee5e5",
      "alt": "Jason happy smiling",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=ee77f0abbe31e64c8d46e9d79c9dc254 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=e082e6e7e2f6d6985d129b8ab3b78ecc 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=587da7d593319c2c4f2214902d9900a4 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=47b6d9dc2847ae40d6486fd1dd4902c4 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=39b408aeebe7edc9e69df83f52479f70 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=baaa1af8f62d5817de116e420d4a4ae8 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-153.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333989&s=f915e92b640dce91f7ed3c0b8ab1844b 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=a50a4e325a84176dbd1d0ff5b1ddc9a5",
      "alt": "Kirsty happy at work",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=a798392388be1394e2896524863d71f6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=3ff4fd756936010021212bc488de273f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=031d6555aff77ef7d4d6c46bb6d8e0ac 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=ae6a90b630a9b3e99be75b46c06ed175 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=4ff43d8f3187d5fdc4f90724a81a46a2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=39592779eb62bed154c87d30ec232d9a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-140.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334048&s=a2977aa164ea4720fd9aff212ccada36 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=a812b49ac298030094d47445eab2497f",
      "alt": "Side view of mike at his desk",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=8fb35bebdd735092fdb712da2b229fca 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=16ac9bb57ab9aeba51a2d79478d6ab8d 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=969190b004b7709b9cfb67f9c1003b8e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=97e4003836d34a4354980f20168fd4d2 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=4dd13dad9ee9baf5991c3a6e62dc0dbf 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=7a8b3ee6d9d7bcd119d2f7f501423a20 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-131.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334150&s=5917be2d57cd7f57a954988a9e221729 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=b3d4bc2577b412e19fc17d0ee0b6774e",
      "alt": "Andy Golpys smiling whilst playing cards with the MadebyShape team",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=654ceefd87426e9cc740077b9a529d20 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=79d739165fde10538254d59adf11cea8 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=2ea21133825b6995a99d6bbe1df91c91 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=ea09cf7281ae64c9b5c59c0843a4aa4c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=9cb6d0953ffcbae86c982a15ffe7f9e5 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=eac1ac35d360df0f7f5eb579535bf200 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=c1b955a758d2706234ef29774faca026 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=7ef31394f5f802f9d781fb822a6e1f30",
      "alt": "Andy chooses some paper samples",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=1dcb03e1ea2ec424e92a27862e26d93e 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=f3b04e72df598490788a68b4d7fcfaf4 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=223baf03d399c7bdabc10dcd7611c3d3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=9b4c341fda5c103d78aeb1c567997398 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=310a3692f1e36f651dc753931f90ebe9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=f5e4b6ca6ce731a16f04d85b5ca40c87 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334270&s=117ba5aa1b9d71c434a4349d5600d6d1 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=f2a52cb253d163f6c8bfa0ab4db4f87d",
      "alt": "Close up of Andy browsing paper samples",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=70a95fc9591773effb33fc1c13c20dac 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=8bd5b68f5197ce986ecb80d36aebbadc 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=64200a29c7f4531a69906939585b0297 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=efefd89584259271309c93091caafb97 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=d0c8190f9ea059c7cb0e7688319a8b5b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=ada79ebdf25618ec9dd9a94e80a5a413 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-118.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334308&s=364a814296e3e95b0bfdd72f9d9aa86f 2000w"
    },
    {
      "tag": "h2",
      "html": "Visiting Clients"
    },
    {
      "tag": "p",
      "html": "Another point was that I had to go and meet clients as well as them visiting me, and these clients are all over the country (the world in fact). So me getting in my car (after paying for car parking) and going to visit them, sitting in traffic just to get out of the city, do a meeting and drive back, was wasting a full day of my time. It just wasn’t working at all."
    },
    {
      "tag": "h2",
      "html": "Getting here"
    },
    {
      "tag": "p",
      "html": "After 12 months we decided that it was enough and that we’d like to move back to our hometown. Atherton is just 15/20 minutes away from Manchester and it’s were myself and Jason’s parents lived. We found a space and over the years have gradually increased the size and spent money on <a href=\"https://madebyshape.co.uk/culture/\">interior design</a>. The space now looks fantastic but it has slowly improved as our businesses grew. We’re in a very convenient location, near 2 train stations, a motorway, and the east lancashire road."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=19e0df11310b220b40d278495e1eeb6a",
      "alt": "Mike and Tom look on at a presentation",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=2957658fdb68abd7fd3ca448402cd6e6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=86edd3e302fd5d68703ef482f317b508 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=efaa42a5f0e80de6fe4b704e17634c27 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=87f0373de7a0368f591da4c99e24b3bd 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=e631f7cd72c9d53d0df68db8803908f2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=934a8cd145e620a4f20f3f2ae479da35 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-113.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334365&s=5687f9eaf60a7541e711a2cecbd6e84b 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76",
      "alt": "Jason going through website wireframes at MadeByShape",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=652965670e22250727215cd3135f15c5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=f0d4e39ade17f12084f35e9730cf195a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a81affbc282100b790cbbd7c9e1975e9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=6f4c38996ac4cb3a24dba16685553437 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a1b8d793678c9402bf16e279a7e5a20c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=1b694876da2165790b9e1303cd1eef17 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=b08cd6e5f8c600923b6fddb80777708b 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=9c4f0fce961c139e8e5c45f9cfa1e1d1",
      "alt": "Kirsty concentrating on the meeting in the studio",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=695531ad7e0c753644770625af3373f0 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=26ee58f504d1e461173b87d54d5d749a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=8a3a7298eb5098385a175113cf645482 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=ca5fb47ca6c554f88317dc10dd647638 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=90bc374b0c6bab2b244cf46a2a8bbba5 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=324dcc2a774337fbd0859725e4b218ef 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-102.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334501&s=daaf9112ab9c7f2fa940abb385fb7395 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=2757a27fb2325bd69107474c1ef7549d",
      "alt": "Mike smiles as Tom questions a wireframe",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=e2675deed0cbf0754403a43a909805cc 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=ab3e0fa7b1cfeb5a22b90262f948dff7 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=9a4b85e718684edd5aa0f9a3612a52ba 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=b5f1a8531cc0d786decbd6e3ba6ebb1f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=93cc182e17c15a4590789673ff14a1a7 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=1e50be3f086617f21761032078457728 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=288f97b5b3500564379459e0b5d3c786 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=031af0adae960f813050f41a8ec4b2b0",
      "alt": "A view from the back of Kirsty's desk",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=085027f3045c496c6cd49243f445d1b8 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=2e806bc0c9b6389aad3d8e436e94e7d2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=b713dbce7b916022386bb62cd8f1f91a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=a323b7516a665256932ee0f4c4682f36 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=a6932744ccf8e4fbfc59d56699b7326d 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=41c8220ae2bf4e98fe193bdbdd106cab 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=62bd15c20b8b23f7b7ec84b65e5afb7d 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=a568b57927ba70da53a5f9707ec5371b",
      "alt": "Close up view of a MadeByShape mug and print",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=beb924ca0f4f576b34e344c0b1f3a9e4 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=f0cd16a3966a05ca0fd0614d2018d2ad 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=98649b152349a3d9f38fefc7ef38f186 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=4f42d9ac3af10a89dd1cc49c6a8093d0 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=47b6d5924c6e34e301e1eb7b3fe3a3a3 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=5b985604e489afd2902ff400662e20c9 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-71.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392914&s=90250cbb56b73ce4bb55de80718449f5 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=fb61b7382576fdf276e8eb59896563a1",
      "alt": "plant with the MadeByShape letter S",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=3dd3261fed42d4c414a5290451355aa7 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=0af19db734bfc37c50e07b9082462530 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=5484577671af221a17181a937567a874 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=78e63c0bc368c1a869860325a88d6b0a 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=02662262a49d9b7fb33d1c6e7e91351c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=7b1581336353e69bc481dcfc6dd02aab 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-62.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484673&s=eb939544255d96306592e6cb43fdcd65 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=98b0127da53decded5e5b36cf0c67bf7",
      "alt": "Close view of the studio plants",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=c5a44d4f2617696260c7e9c5e268519d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=5d7bc01458fadf54ea5d9fc5dd65928a 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=4ab27e58923ca1b5e8b8b4e305b71011 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=b9b05356cf626c86c013e9f05398e924 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=baf9b1d50b1b63f4bce12243283883ee 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=3b1b8213712905d262892b2eea7bb375 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-59.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484702&s=d2b595c3573c3f0c294fd4e60a786313 2000w"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=3a50822c1587b9fa76fb58bb7a7c1326",
      "alt": "Comfy chair area in teh studio",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=a8abc7789357caa0b93907f3812edeb5 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=8c77a17aee071692b9e1788b64722b8c 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=d6c38302da9b397acaefcd16528786e8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=4d6c5301aa184cd1ee025c736262d005 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=20e1d53141efc1658911f43591794a3e 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=42f28a305195114d957f1cb48a0dc662 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-49.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485235&s=c9258e33dd8e7a6c79de6326de726c83 2000w"
    },
    {
      "tag": "p",
      "html": "When we lose client pitches, I always ask why. And nobody has ever said that we lost a pitch because we weren’t in the city centre of Manchester. And as we have grown over the years, we have clients all over the world. From clients in Australia, China, Miami, London, Dublin, Paris, Manchester, Cheshire etc. and most of the communication is done via email or phone."
    },
    {
      "tag": "p",
      "html": "So that’s our short story about why we aren’t in the city. Do you have a story of your own you can share?"
    }
  ],
  "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it": [
    {
      "tag": "p",
      "html": "So, why do we design websites on desktop first?"
    },
    {
      "tag": "p",
      "html": "Does that mean we care more about desktop users? Are we just going to shrink everything down when we get to mobile? And haven't we all been told for years that everything should be <em>mobile-first</em>?"
    },
    {
      "tag": "p",
      "html": "All fair questions. And because we get asked this A LOT, we thought we'd explain a little more about<a href=\"https://madebyshape.co.uk/culture/\"> how we work</a> 😅."
    },
    {
      "tag": "p",
      "html": "At<a href=\"https://madebyshape.co.uk/\"> MadeByShape</a>, we design desktop-first because starting with the largest version of a website gives our designers the freedom to establish the full creative direction before our developers build that experience responsively across different screen sizes."
    },
    {
      "tag": "p",
      "html": "We're not stuck in 2009. And mobile definitely isn't an afterthought for us."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=4590dfcff3f6adec815ecc56ef5847fd",
      "alt": "Desktop vs mobile 1",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=b7bd02932aec855d3f1e5df66f777483 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=c52719433e3d365f1f937fb573ef2dcc 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=874c849881379c51d29a09e0191d03ce 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=dfcb73a0600791f2629813a18d3ee278 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=3374f6fa025dd414baa3a8f72bdf2c62 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=b799f9f332b966fae01192601d4bd038 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-1.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352888&s=36081070afdf10b3f8c848df9a434177 2000w"
    },
    {
      "tag": "h2",
      "html": "Why start with desktop?"
    },
    {
      "tag": "p",
      "html": "Simple. It gives us the biggest canvas to work with."
    },
    {
      "tag": "p",
      "html": "We can establish everything that could form part of the experience – typography, layouts, imagery, navigation, interactions, functionality and all the other good stuff – without immediately restricting ourselves to a smaller screen."
    },
    {
      "tag": "p",
      "html": "If we designed mobile-first, we'd be starting with the most restricted version of the website, where certain elements naturally need to be simplified or removed."
    },
    {
      "tag": "p",
      "html": "We'd rather start by asking \"what's the best website we can create?\" and then work out how that experience should adapt when there's less space."
    },
    {
      "tag": "p",
      "html": "For the bespoke websites we create, that gives us so much more creative freedom. We're not choosing a template, dropping your logo in and changing a button colour. The design needs to communicate something about your business, and starting with the biggest canvas gives us the room to properly explore that."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=be780e0b15f307adfc1ac652620251ed",
      "alt": "Desktop vs mobile 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=61c4b1170c571696118157d4126dd440 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=afe9c24ea738a3ea85273e446703b5b2 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=7b16eecfce5cbaaac58dcb55d8aa68e0 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=3ee7e31cdfbb9c31b8f05c5bcc2a7b03 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=55003c09e1390380e007c54699888ec5 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=d90ecdd97c859e3d054dfb92223f46de 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-2.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352890&s=91e9559d64b9144b5b0097bd09022428 2000w"
    },
    {
      "tag": "h2",
      "html": "But what about mobile?"
    },
    {
      "tag": "p",
      "html": "This is the important bit: <strong>desktop-first doesn't mean desktop-only.</strong>"
    },
    {
      "tag": "p",
      "html": "We're creating one responsive website, not separate desktop, tablet and mobile websites."
    },
    {
      "tag": "p",
      "html": "Our designers establish the website at its largest size. From there, our developers build it responsively so it naturally adapts as the available space changes."
    },
    {
      "tag": "p",
      "html": "Layouts might reflow. Typography might scale. Navigation might change. Images might move. We're not taking the desktop website and squeezing it until it fits on an iPhone. Promise."
    },
    {
      "tag": "p",
      "html": "And there's a reason we don't design every possible size. There are loads of different phones, tablets, laptops and monitors out there. One static mobile design could never represent how your website will look across all of them."
    },
    {
      "tag": "p",
      "html": "Responsive<a href=\"https://madebyshape.co.uk/web-development/\"> web development</a> fills in those gaps."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=1ab7a511917818a2d23fa4cab9c97c72",
      "alt": "Desktop vs mobile 3",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=bda6d7956591283258a8eeb00452a93a 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=7d6c7d8e49256e2f02298849f258a16f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=3e61a4d3d457ff7779d8f07aa01804a0 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=23c7459aa7644bbaded6555aa161951a 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=80627656d5fdfc91e6b7a5aff4691367 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=45086b72d891e8a09aeb389d6b39d117 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/desktop-vs-mobile-3.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1788352894&s=930e93ecf411abe01a87b38b55d78041 2000w"
    },
    {
      "tag": "h2",
      "html": "And yes, people still use desktop"
    },
    {
      "tag": "p",
      "html": "With all the talk about <em>mobile-first</em>, you'd be forgiven for thinking nobody visits websites on a laptop anymore."
    },
    {
      "tag": "p",
      "html": "That's not actually the case."
    },
    {
      "tag": "p",
      "html": "<a href=\"https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/united-kingdom\">Statcounter's UK data for July 2026</a> puts desktop at around <strong>50.6% of web usage</strong>, compared with approximately <strong>45.1% for mobile</strong>."
    },
    {
      "tag": "p",
      "html": "Of course, that varies from business to business. But the point is, desktop hasn't disappeared. Far from it."
    },
    {
      "tag": "p",
      "html": "And we're not choosing between giving desktop <em>or</em> mobile users a good experience anyway. Starting with desktop is simply the first step in creating a website that ultimately works across both."
    },
    {
      "tag": "video",
      "src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/Madebyshape-Responsive-Design.mp4"
    },
    {
      "tag": "h2",
      "html": "We don't just build it and hope for the best"
    },
    {
      "tag": "p",
      "html": "Not seeing a separate <a href=\"https://madebyshape.co.uk/web-design-blog/how-not-having-a-mobile-friendly-site-hurts-your-business/\">mobile design</a> doesn't mean nobody is checking how your website looks on one."
    },
    {
      "tag": "p",
      "html": "Once your website has been built, it goes through a full quality control process across our design and development teams. We test it across different devices and screen sizes to make sure the design translates properly, everything behaves as it should and the experience follows UX and UI best practices."
    },
    {
      "tag": "p",
      "html": "If something doesn't work at a certain size, we fix it before it reaches you."
    },
    {
      "tag": "p",
      "html": "So no, mobile isn't something we suddenly remember the week before launch 😂. It's part of how the website is developed, tested and delivered."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=4544984d771f3f6f4a8f45ba970e0e25",
      "alt": "Shape April 2022 HR 90",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=01e53e38cfedac32df8bbdbd6ab87c70 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=f930391b78abf38ed076d698b1c8f1a9 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=ce9e42df30a710f96e1e40a14a658fe8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=37af476eecfcd0c1ee16aa59b0edc55f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=383e0c474e14d3422de0d8ecfdddae73 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=d20ced2d23f1562ac24688c6f2836443 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=303c31ae67fd472e69e417c03dd0d1a6 2000w"
    },
    {
      "tag": "h2",
      "html": "Desktop first. Responsive always."
    },
    {
      "tag": "p",
      "html": "For the kind of websites we design? Desktop-first is 100% the right approach for us."
    },
    {
      "tag": "p",
      "html": "We're a<a href=\"https://madebyshape.co.uk/web-design/\"> web design</a> and<a href=\"https://madebyshape.co.uk/branding/\"> branding</a> agency creating bespoke websites where there's a lot to think about – brand, content, messaging, functionality, movement and user journeys."
    },
    {
      "tag": "p",
      "html": "Starting with the largest canvas gives all of that the space it needs."
    },
    {
      "tag": "p",
      "html": "We're desktop-first, not desktop-focused."
    },
    {
      "tag": "p",
      "html": "So if you're looking at the first designs we've sent over and wondering <strong>\"where's mobile?\"</strong>, don't panic. We haven't forgotten it. We're just establishing the big picture first, then our developers will make sure it works beautifully on the little one too."
    },
    {
      "tag": "p",
      "html": "We promise, desktop-first doesn't mean mobile gets the short end of the stick. Every website we build is responsive, with absolutely no sad, squashed mobile versions in sight."
    },
    {
      "tag": "p",
      "html": "Wanna take a nosy at<a href=\"https://madebyshape.co.uk/work/\"> our work</a> to see the proof? 👀"
    },
    {
      "tag": "p",
      "html": "And if your project does specifically require mobile designs, no problem. Just let us know, and we can factor that into the project."
    },
    {
      "tag": "p",
      "html": "As always, <a href=\"https://madebyshape.co.uk/contact/\">get in touch</a> if you have any questions or want to <a href=\"https://madebyshape.co.uk/project-planner/\">start a project with us</a>!"
    }
  ],
  "why-we-love-craft-commerce": [
    {
      "tag": "p",
      "html": "As well as being an amazing Content Management System (CMS) - Craft also can be a powerful eCommerce platform. We’ve used many in the past such as Cart Throb (EE), Magento, Shopify etc. But we’ve found that <a href=\"https://madebyshape.co.uk/craft-commerce/\">Craft Commerce</a> can perform better than all of these when you use it correctly."
    },
    {
      "tag": "p",
      "html": "Craft Commerce is super flexible, allowing you to run a basic click &amp; buy shop, right up to a full enterprise store with enhanced features. So we thought it would be good to break down the features we like and what we’ve added to Craft Commerce"
    },
    {
      "tag": "h3",
      "html": "<strong>Variants</strong>"
    },
    {
      "tag": "p",
      "html": "Most eCommerce platforms come with variants, but not as powerful as Craft Commerce. Variants are different options a user can choose when buying a product e.g. Size, Colour, Weight etc. Normally your limited to Size &amp; Colour, but with Craft Commerce you can extend this to be whatever you like, and add more data if you need.<br>\nE.g. A variant could have an image of that particular colour / size attached to it, as well as stock levels."
    },
    {
      "tag": "img",
      "src": "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/blog-craft-commerce-variants.png",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "<strong>Cart Abandonment</strong>"
    },
    {
      "tag": "p",
      "html": "From a shop owners point of view, having the ability to view who has abandoned their cart is important. You can see which products people are interested in and also remind them to come back to the shop to complete their purchase. Craft Commerce comes with this in it’s core, and also has the ability to see ‘Active’ carts so you can see who is currently on the site and what they are buying."
    },
    {
      "tag": "img",
      "src": "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/blog-craft-commerce-cart-abandonment.png",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "<strong>Shipping</strong>"
    },
    {
      "tag": "p",
      "html": "Craft Commerce (From our point of view) has the most flexible shipping systems available by giving shop owners full control other their shipping regions and methods.<br>\nShipping methods (E.g. Free Shipping, Next Day Shipping etc) are created, but can each have their own set of rules. So if you only wanted Free Shipping available to customers in the UK over £10.00 you can do that, and also still have Free Shipping for customers in the US over £100."
    },
    {
      "tag": "h3",
      "html": "<strong>Promotions</strong>"
    },
    {
      "tag": "p",
      "html": "Normally discounted products (Especially in Shopify) are adjusted on a ‘per product’ basis. E.g. If you had 20 products that were on sale by 10%, you would have to manually edit each product’s price. Not in Craft Commerce! You can create a ‘Promotion’ and apply that to a set of products / or category of products and set how long that promotion should run for. Saving you many hours of admin work."
    },
    {
      "tag": "h3",
      "html": "<strong>Order Management Workflow</strong>"
    },
    {
      "tag": "p",
      "html": "When a new order comes in you can track and update the progress of that order, giving you a visual break down of where products are at in the fulfilment process. Your customers also can see the history (E.g. Processing &gt; Picked &gt; Shipped &gt; Delivered) of their order and it also emails the customer whenever the status changes, keeping them in the loop."
    },
    {
      "tag": "p",
      "html": "You can also print off invoices / shipping labels making it easier to package your products"
    },
    {
      "tag": "h3",
      "html": "<strong>API / Integrations</strong>"
    },
    {
      "tag": "p",
      "html": "Even though we feel Craft Commerce is solid enough to use straight out of the box, we’ve realised that some clients may want to extend this functionality, or even link up with a 3rd Party piece of software. Craft Commerce’s API allows us to do this no problem. So if you want to link up with a 3rd Party delivery service, this wouldn’t be a problem (In fact, we’re already working on this - Watch this space!)"
    },
    {
      "tag": "h3",
      "html": "<strong>Support</strong>"
    },
    {
      "tag": "p",
      "html": "A big selling point of Craft Commerce is that it comes with support within the price you pay for the commercial add-on. This not only makes our developers feel better knowing that <em>*IF*</em> there is a problem, we have a helping hand. But also our clients know that problems are fixable quickly."
    },
    {
      "tag": "p",
      "html": "-"
    },
    {
      "tag": "p",
      "html": "For more information on <a href=\"https://madebyshape.co.uk/craft-commerce/\">Craft Commerce check out their features</a> and if you have an <a href=\"https://madebyshape.co.uk/ecommerce/\">eCommerce</a> / Shop website in mind and are thinking of going ahead, fill out our <a href=\"https://madebyshape.co.uk/project-planner/\">project planner</a> to get started."
    },
    {
      "tag": "p",
      "html": "We recently created a video walkthrough to help show you just how good Craft Commerce is to use, highlighting some of its standout features and its intuitive usability. Take a look below!"
    },
    {
      "tag": "iframe",
      "src": "https://player.vimeo.com/video/560517989?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
    }
  ],
  "why-we-love-dribbble": [
    {
      "tag": "p",
      "html": "Created by Rich Thornett and Dan Cederholm, Dribbble was planned to be a side project, but since going from strength to strength, Dribbble seems to be the industry standard go-to resource for discovering and connecting with designers around the globe. In the words of It’s creators, Dribbble is a “Show and Tell for Designers”. And here at Shape we simply can’t get enough of it!"
    },
    {
      "tag": "p",
      "html": "Growing up, Rich wanted to become a professional basketball player but found his skills as a Developer and Designer were much too strong to live that dream, So he decided to give Dribbble an out-of-the-ordinary theme.. With terms like teams, shots, rebounds, buckets, player cards, and a player handbook, Dribbble is every bit inspired by the game of Basketball.. I find this gives it a quirky edge over any similar sites, it's gives it a friendly character and makes people want to come back again and again."
    },
    {
      "tag": "h3",
      "html": "From friends and family, to clients and fellow designers, Dribbble gives the Design Community a way to be more active online."
    },
    {
      "tag": "p",
      "html": "One of the main reasons Dribbble is good for a Studio like Shape is that Web Design isn't as fast as your average Graphic Design job. Although we aren't necessarily restricted to Web Design, we do deal with Web Design in pretty much all of our jobs at Shape, and with websites, they generally take a lot longer to design, develop, build and complete than your average Graphic Design job."
    },
    {
      "tag": "p",
      "html": "For instance, Web Design has so much more possibilities when Designing, things like Button/Link hovers, Colours, Fonts, Is it one page, or multiple pages? How many Pages does the site need? What will that link do when you press it? Where will it take you?.. The list is endless!"
    },
    {
      "tag": "p",
      "html": "For instance we recently finished a website for <a href=\"https://rachelbatesinteriors.com/\">Rachel Bates</a> (Which is due to go live on Wednesday), an interior designer whose passion has driven her to start her own business. The project started over 12 months ago, with 3-4 months of that uploading content, which I can assure you is no mean task, 2000 products proved to be a pretty time consuming effort."
    },
    {
      "tag": "p",
      "html": "Taking this time into consideration, from the outside it would have seemed like we hadn't been doing much, or had slowed down, which is never good.. But with a resource like Dribbble, it helps us to constantly update our followers with jobs like Rachel Bates, therefore helps us to build a good online presence."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=6cd9dbae359c143800f6eef11830eb39",
      "alt": "Weddings Dribbble shot",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=6c90f4f277961f1684b2aac4b085c8b3 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=4e096cd267fabb22635d05e38a679009 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=af45cd2809514acbb1382b1c716701ea 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=2ab4a442eb58c30bea909928157a662c 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=964e291d87ccc5d64e72f87fb14c3fcd 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=44606918cf998c9c4efb03999bc8a893 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Weddings-Dribbble-shot.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=d819b311cdf4a7179def2409251bc627 2000w"
    },
    {
      "tag": "p",
      "html": "Just as a comparison, In the time we have built this website, We have undertaken plenty of general Graphic Design jobs, from logo designs and branding, to print designs and brochures, these have all been designed, developed, and finished in the time it took to build just one website!"
    },
    {
      "tag": "p",
      "html": "Without rambling on too much, What I’m trying to get at is that Dribbble helps us to be active on the portfolio front, and with its more laid back feel helps us to be less picky with what we share to our followers."
    },
    {
      "tag": "p",
      "html": "Dribbble helps us to show snapshots of ongoing projects which ideally leads us to more followers, a greater audience, and ultimately more clients, which is always good. At present all 5 of us are regularly updating our Dribbble ‘Dashboards’ which are shared on Shapes ‘Dashboard’ also."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=698c8fc42adcd81d1dc7069cea107586",
      "alt": "Dribbble snapshot 2020",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=7de9ece0a299e0e345ef4d82ac43eec1 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=fd26a7ad5b200c3db17fa8a9bec0c636 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=172577533d594a2bd1ea7c14982e53a2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=d9abe71d0dab73033f09640e324f277b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=340779c457ba7b6bcdd199cc2beba1bc 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=3094f5b7eb6ead416c0dd84d06efc9dd 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Dribbble-snapshot-2020.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=cee1e6013a0a761089af3e6e0be596f1 2000w"
    },
    {
      "tag": "p",
      "html": "Dribbble can also be used to post several designs and to ask the opinion of thousands of skilled Designers across the world."
    },
    {
      "tag": "p",
      "html": "Unlike any average online portfolio sites, Dribbble is quicker, and easier. For example, I have got an online portfolio on a website called Behance, which is run by Adobe. It would be an understatement to say I haven't updated my Behance profile in a while, the whole website, and tone seems to be a little serious for me, and Designers only post completed, polished Designs. Other than the ‘Work In Progress’ section which has the slightly corny alias of ‘WIP’, there is nowhere to share your ongoing, and very much incomplete designs, and to be honest I don't think anyone actually looks at that section on Behance, so to post any 'WIP' would be a complete waste of time."
    },
    {
      "tag": "p",
      "html": "If you are at all interested, You can go check out my Behance Profile <a href=\"https://www.behance.net/design-by-mike\">Here.</a>"
    },
    {
      "tag": "p",
      "html": "I find Behance a little lacklustre and have contemplated deleting my profile as I can’t see any reason why I would share any of my work on there in the future, when Dribbble has given me a much more enjoyable user experience when sharing my work. Behance is the Portfolio equivalent to what Tumblr is to blogs, like really.. Does anyone ever go on Tumblr? ( However, a good feature of Behance is that you can link it through to LinkedIn )."
    },
    {
      "tag": "p",
      "html": "At present it’s my job to keep Shape’s activity high on Dribbble, I usually upload 3-4 ‘Shots’ on a Tuesday and the same on a Thursday or Friday depending on my workload. I try to keep it fresh and I am constantly experimenting with different ways of showcasing our work, On Dribbble you can post pretty much anything which is good for us, we have the freedom to do what we want."
    },
    {
      "tag": "p",
      "html": "Since it’s creation Dribble has grown from strength to strength Dribbble has 6 million active users and 3.5 million registered users, on average posting 1 shots a day, and 420,337,289,695 Pixels Dribbbled, I’d say Dribbble is one of the best online resource sites in the world at this time for design and digital. Other than document sizes, there are no restrictions, and no hassle, You just choose your image, click upload, and your done.. simple huh?"
    },
    {
      "tag": "p",
      "html": "I would recommend all of my Designer friends to give Dribbble a ‘shot’ (Pun Intended)"
    },
    {
      "tag": "p",
      "html": "Why don't you check out our <a href=\"https://dribbble.com/madebyshape\">Dribbble Dashboard</a>."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=4defef6557eb34d79a2bda270afa832b",
      "alt": "Shape Dribbble 2020",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=dcb69723055598e83392494d222e8e02 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=83818d757b836414b54a3e6311089e0f 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=84f2127f8e9858842770333c3ebcaab3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=9a474398449cbb238cbcb1a463e10759 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=46d5e84f3f040894813801e3bbeb2eb2 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=15d9ccec8d71079058f79566aa6a32e6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-Dribbble-2020.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=28512aee71b0268d8ccc308c9bb3d594 2000w"
    }
  ],
  "why-we-love-loom-video-recorder": [
    {
      "tag": "p",
      "html": "If you haven’t heard about Loom yet chances are you will very soon. Loom video recorder is a neat piece of software that lets to record videos using your camera, desktop, and microphone at the same time and then edit and share your creations in seconds."
    },
    {
      "tag": "p",
      "html": "In today’s world, we’re always looking for better ways to connect remotely. Everyone has Slack on their phones not just their desktops. Zoom has been normalised almost enough that the novelty backgrounds have <em>all but</em> disappeared. Second Life is being resurrected as the Metaverse. Loom is the natural next step for slick streamlining of creative teamwork activities, and connecting on the digital landscape."
    },
    {
      "tag": "p",
      "html": "In this article, I’ll take a closer look at Loom, why we use it as a team here at MadeByShape, and how businesses can make the most of it."
    },
    {
      "tag": "h2",
      "html": "What is Loom Video?"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.loom.com/\">Loom</a> is a free async video recording software that lets you create, edit, and share interactive videos on a range of different platforms."
    },
    {
      "tag": "p",
      "html": "Loom video recording was created in 2016 by Shahed Khan, Joe Thomas, and Vinay Hiremath, three close friends who started their journey together in app usability testing. Over the next six years, Loom quickly grew into the app that it is today, usable on PC and Mac as an app or web extension, as well as on mobile. It’s touted for its speed and simplistic user interface that make it super quick and easy for anyone to record a video, make a few tweaks and send it to anyone via email, Slack, embedding, or social sharing."
    },
    {
      "tag": "p",
      "html": "At MadeByShape we love Loom. As an agency that works in the visual and often complicated world of <a href=\"https://madebyshape.co.uk/web-design/\">designing and building websites</a>, we need to be able to convey our messages and thoughts accurately and sometimes just words won’t do. For example, if our web developer <a href=\"https://madebyshape.co.uk/about/tom-pickering/\">Tom</a> wants to help me out by explaining how to add content to a new type of content block in <a href=\"https://madebyshape.co.uk/craft-cms/\">Craft CMS</a>, explaining it over Slack takes a while and leaves a lot up to interpretation. Creating a quick video speeds things up significantly."
    },
    {
      "tag": "p",
      "html": "In fact, here’s a video of Tom doing just that:"
    },
    {
      "tag": "iframe",
      "src": "https://www.loom.com/embed/984d5f87f7a54fcd9bdf44d6258337ec"
    },
    {
      "tag": "p",
      "html": "We think that <a href=\"https://madebyshape.co.uk/web-design-blog/the-benefits-of-using-craft-cms/\">Craft is the best CMS</a> but often our clients haven’t used it before. We like to support our clients’ training on their new website with lots of explainer videos that they can watch, refer back to, and share amongst their teams. Loom lets us do just that."
    },
    {
      "tag": "p",
      "html": "But there’s more to Loom than streamlining workflows. The working world will never be the same after Covid-19, with many businesses, like ours, opting to give employees the choice of working in the office or <a href=\"https://madebyshape.co.uk/web-design-blog/one-year-working-from-home/\">working from home</a>. Loom is one of many apps contributing to furnishing our digital office space, helping to “foster more authentic communication between people at work, and convey complex scenarios and ideas with empathy” according to co-founder Shahed Khan."
    },
    {
      "tag": "h2",
      "html": "Pros and Cons of Loom"
    },
    {
      "tag": "p",
      "html": "Here are the pros and cons of Loom based on our usage at MadeByShape."
    },
    {
      "tag": "h3",
      "html": "Pros"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Immediate Upload and Share:</strong> Loom’s integration with Slack allows for rapid video sharing, minimising downtime typically spent on uploads.",
        "<strong>Repeat Viewability: </strong>Videos can be rewatched again and again once shared meaning more complex explanations can be digested at the pace of each of your team members. This also means Loom is great for inducting new staff and providing training without putting other staff members out of action too much.",
        "<strong>Autonomy and Non-disruption:</strong> Loom videos can be created and viewed at the user’s convenience, making it ideal for updates. Sometimes we don’t want to disrupt everyone’s schedule for a quick update or a briefing, so sending a Loom video round is a great way to provide the important information in a non-invasive way.",
        "<strong>Intuitive Interface:</strong> Loom’s clean and user-friendly interface is particularly beneficial for visually oriented teams like ours.",
        "<strong>Multi-platform Use:</strong> Whether on desktop or mobile, Loom’s flexibility is a significant advantage for dynamic teams. And it’s integrated with Slack, our office messaging platform of choice. This is great for our team because it means we’ve got lots of flexibility for where and when we need to share and watch videos.",
        "<strong>Advanced Video Trimming:</strong> Enhanced trimming capabilities allow for multiple clip edits within the same session and editing via transcript for precise adjustments​.",
        "<strong>Annotation Capabilities:</strong> Drawing tools are now available while recording on certain Loom plans, albeit they disappear after 5 seconds to maintain screen clarity."
      ]
    },
    {
      "tag": "h3",
      "html": "Cons"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Screen Selection Sensitivity:</strong> Selecting the correct screen for recording can sometimes be cumbersome and may benefit from more intuitive controls.",
        "<strong>Limited Editing in Screenshots (in Beta):</strong> While screenshot editing has been introduced, it is currently in private beta and not available to all users, which limits its immediate utility​.",
        "<strong>Content Censoring:</strong> There is still no feature for censoring sensitive content like names and contact information during the editing phase."
      ]
    },
    {
      "tag": "h2",
      "html": "How much does Loom cost?"
    },
    {
      "tag": "p",
      "html": "<a href=\"https://www.loom.com/pricing\">Loom’s pricing structure</a> consists of three levels depending on how much freedom you need when making videos."
    },
    {
      "tag": "p",
      "html": "<strong>The Starter package</strong> is free and includes everything you need to create and share short videos. This is ideal for anyone wanting to do a quick demonstration, ask a question, or get their point across. But it has limitations on how many creators you can have, what they can do, how many videos they can save to their libraries, and how long those videos can be.<br><strong>The Business package</strong> works out at $15 per creator per month when you pay annually. On this package, creators have more freedom to make longer videos and store more videos, plus they get useful extras such as closed captions, custom CTAs, and removal of filler words (all your ‘um’s and ‘ah’s)."
    },
    {
      "tag": "p",
      "html": "<strong>Business + AI </strong>is $20 per creator per month, and enhances your video communications with advanced AI features. This premium plan builds on the Business package by adding filler word and silence removal, AI-generated titles, summaries, and chapters, as well as the ability to edit videos directly via transcript. Ideal for creators looking to produce polished, concise, and viewer-friendly content, it also includes customisable AI workflows and variables for personalised videos."
    },
    {
      "tag": "p",
      "html": "<strong>The Enterprise package</strong> is aimed at sales teams and those with sensitive content. It offers a bespoke set-up for your individual business needs. Enterprise has advanced admin and data security as well as integration with platforms like Salesforce, Okta, Auth0, GSuite, OneLogin, Azure, ADFS."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=153905621ea076d8d3277bf77d8c0a5f",
      "alt": "Updated loom pricing",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=ce85426acca0da5d1799ffe5977d645d 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=6013c97f7c054506fd5ab801c2d40df0 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=6e2ff54122be1421a77ad61b00c5ad24 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=ac423e914675293c383bd62d950de160 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=b6283d943175252373bc21c378550f5a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=c1adcb21372a36fa6c1c5bf67a8c2ebc 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/updated-loom-pricing.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730723410&s=11c26989040aa3235d9c633940297bc7 2000w"
    },
    {
      "tag": "p",
      "html": "Image source: www.loom.com"
    },
    {
      "tag": "h2",
      "html": "Loom Features"
    },
    {
      "tag": "p",
      "html": "So what are the main features of Loom? How does it stand out?"
    },
    {
      "tag": "p",
      "html": "<strong>1. Compatibility and Integration</strong>"
    },
    {
      "tag": "p",
      "html": "Loom is compatible with Chrome, Mac, Windows, and iOS. It can be used as a web extension or as downloaded as an app. Loom can also be integrated with Slack meaning effortless sending of videos to Slack channels and teammates, and with project management tools like Asana and ClickUp."
    },
    {
      "tag": "p",
      "html": "With one click of a button, you can share your video with contacts on email, via all major social media platforms, or embed it on a page. You can choose to embed the video in responsive or fixed size depending on where you expect people to view it and even include a gif thumbnail."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=2141e15335927c6d84e74c9301fd95cf",
      "alt": "Share and embed windows for Loom",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=1e1e5f143a42e0ca4aed3cd1c6ae36d2 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=2a0df65df803ba74e112e8e378beae37 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=7663187eb4b6c3a60752ec8c40595443 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=44d2ce85af24288662afd4263f0fd1ef 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=cce4e475ad56138befa377cef2fd659a 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=3d74b6f6249c294b9f0a02237c722887 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/share-and-embed-windows-for-Loom_2022-02-15-135331_zjgb.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933211&s=802ef68ed57b6e0f8518019d9bbf19b1 2000w"
    },
    {
      "tag": "p",
      "html": "Image source: www.loom.com"
    },
    {
      "tag": "p",
      "html": "<strong>2. Engagement</strong>"
    },
    {
      "tag": "p",
      "html": "Viewers can engage with your videos. You’ll get notifications if someone reacts or adds a comment. Use the comment section to quickly reply to people’s questions. On a business account, you can also view whether people have watched your videos and where they stopped watching."
    },
    {
      "tag": "p",
      "html": "<strong>3. Usability and Editing</strong>"
    },
    {
      "tag": "p",
      "html": "The video playback speed is adjustable, meaning you can speed through a video you’ve already watched if you need to find a certain part, or if you’re following through an explainer video a second time and need to work more efficiently."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=ad09dab3160afefbd1a84f9f2d770dcd",
      "alt": "Loom editing",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=016ac49f731cb6544a0f4fcd811a5b23 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=ca711e21ca756292c54f32120dc33d2e 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=600d44d847c48d563e60da6b0acf402b 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=beb08ebe3a7cb3f10f0de5c4c44b192f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=6aad675766093c1c26b57021d8d9ab96 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=f8d21927ba938d7e6fa68bcad17f1f45 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/loom-editing.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644929911&s=80d13ed37bb657662887e8d5261c0800 2000w"
    },
    {
      "tag": "p",
      "html": "Image source: www.loom.com"
    },
    {
      "tag": "p",
      "html": "Editing and trimming your videos is easy, so there’s no need for a second take if you scrambled your words or had to reply to an email mid-recording. On the Business package, it’s even possible to generate closed captions for your video."
    },
    {
      "tag": "p",
      "html": "On the Business package, you can also add a call to action button prompting your viewers to take the next step after watching your video."
    },
    {
      "tag": "p",
      "html": "Recording what’s happening on your desktop or select a Loom recording canvas where you can type out points, brainstorm ideas, or make notes for everyone else to follow."
    },
    {
      "tag": "p",
      "html": "<strong>4. Privacy and Visibility</strong>"
    },
    {
      "tag": "p",
      "html": "Save your videos in individual folders in your library and decide who can view them and who can’t. This is a great feature for an agency where we can create a single folder and share it with our clients so that each video that goes into the folder can be viewed by them."
    },
    {
      "tag": "p",
      "html": "In terms of what viewers see, you can specify whether you want your headshot (either profile picture or camera feed), your voice, desktop, or a combination of all on the recording."
    },
    {
      "tag": "h2",
      "html": "What do we use Loom for?"
    },
    {
      "tag": "p",
      "html": "Co-founder Shahed Khan explains in a TechCrunch interview, “sales teams use [Loom] to close more deals by sending personalized messages to leads. Marketing teams use Loom to walk through internal presentations and social posts. Product teams use Loom to capture bugs, stand-ups, etc.”"
    },
    {
      "tag": "p",
      "html": "I joined Shape back in April 2021 when we were all deeply entrenched in the national lockdown and working remotely. I know that training someone on new systems and processes comes with its challenges when you can’t physically sit down together in front of a screen. Sending Slack messages or arranging ‘quick’ video calls to explain things that would otherwise take seconds, slows people down considerably when they have to do it over the internet."
    },
    {
      "tag": "p",
      "html": "Loom is invaluable for making tedious tasks like these a breeze. Here are some other ways we use Loom to get our points across:"
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Training clients</strong>: just as we train team members, each of our clients needs to be trained on how to use their new website’s CMS. We create straightforward training videos and respond to clients’ questions with quick clips to keep things clear.",
        "<strong>Explaining design concepts</strong>: being able to gesture, demonstrate, and visually walk through <a href=\"https://madebyshape.co.uk/branding/\">brand design</a> concepts helps our designers to convey their processes and outcomes.",
        "<strong>Clarifying problems and explaining resolutions</strong>: by filming videos we can efficiently demonstrate snags in our <a href=\"https://madebyshape.co.uk/web-development/\">website developing</a> processes and share instructions or explanations. This also helps us if we’re trying to identify and confirm an issue raised by one of our clients.",
        "<strong>Project briefing</strong>: when schedules don’t line up we can record a project briefing video for each team member to watch at a time that suits them. These videos can be saved and referred back to at any time helping all of us to digest the information we need to.",
        "<strong>Project updates</strong>: if you’re familiar with writing up your notes into an email after each meeting, you’ll know how tedious this task can become. Using Loom to create a video makes this process faster, more efficient, and more engaging. Use Loom to record yourself, or use the recording canvas feature to select a template and write out your notes as you speak in real-time.",
        "<strong>Sharing ideas and inspiration</strong>: for those websites where we love the way the menu has been animated, or those ideas that are just better sketched out while we think out loud, Loom gives us the platform we need to share them as a team."
      ]
    },
    {
      "tag": "p",
      "html": "Here’s brand designer <a href=\"https://madebyshape.co.uk/about/ella-dawson/\">Ella</a> taking us through a concept design on our preferred website design tool <a href=\"https://madebyshape.co.uk/web-design-blog/why-we-prefer-to-use-figma-instead-of-sketch/\">Figma</a>. When we present our design concepts, Loom gives us the chance to walk through our thought process and highlight key elements, as well as describe and show how elements might move or animate on the built website."
    },
    {
      "tag": "p",
      "html": "All of this can get overlooked if we simply hand over a design for our clients to digest on their own. There’s nothing like the first reveal of a new website concept design, and we want our give our clients the full experience."
    },
    {
      "tag": "iframe",
      "src": "https://www.loom.com/embed/140a245c7d4b4ea2bb11753af05203f0"
    },
    {
      "tag": "p",
      "html": "At MadeByShape we’re always looking for innovative ways to integrate our communications and remove roadblocks on the way to <a href=\"https://madebyshape.co.uk/web-design/\">creating beautiful websites</a>. Loom suits us, and it’s slotted conveniently and unintrusively into our workflows."
    },
    {
      "tag": "p",
      "html": "Are you on the lookout for one such beautiful website? <a href=\"https://madebyshape.co.uk/contact/\">Let’s have a chat</a>."
    }
  ],
  "why-we-prefer-to-use-figma-instead-of-sketch": [
    {
      "tag": "p",
      "html": "Figma is one of the latest programs which we have started to use, and ever since changing from <a href=\"https://www.sketch.com/\">Sketch</a> we've loved every minute of it. We loved it so much we just had to do a post about it!."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=02cae394524c8fc7bd5c512fcf511ebd",
      "alt": "Why we prefer to use Figma instead of Sketch Hero",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=c246ad407381f8e0a799add493bad26a 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=2ff5ea8103d33b5cceb9cea317758cb3 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=145a2669eee800137298b12fb16cdce5 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=36945000225f804c7186ce1e153d28a8 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=48ef630a346fda6ed6f5434b6d1720e7 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=78d506609baf2533d975cf45d9bc0548 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=165e129b9a723283d154fcfb323604fb 2000w"
    },
    {
      "tag": "h2",
      "html": "Introduction"
    },
    {
      "tag": "p",
      "html": "Sketch has been our primary design tool for quite some time now here at Shape, until we heard about the new"
    },
    {
      "tag": "p",
      "html": "We started using it as an alternative to <a href=\"https://www.adobe.com/uk/products/photoshop.html\">Adobe Photoshop</a>, We did a blog comparing the 2 a while back, <a href=\"https://madebyshape.co.uk/web-design-blog/sketch-vs-adobe-photoshop/\">Sketch vs Adobe Photoshop</a>. Let me tell you it was a breath of fresh air, with its modern interface, Artboards on one canvas, it had plugins to help with the design process.. We thought it couldnt get any better.<br><br>And then <a href=\"https://www.figma.com/\">Figma</a> came along, with a load of extra features which sets it head and shoulders above Sketch (in our opinion). Figma has opened a whole new level of possibilities when creating <a href=\"https://madebyshape.co.uk/web-design/\">UI</a> designs, the performance and interface work so much better than Sketch. The collaboration within the app helps our team to easily work together, help each other or pick up someone else's design to carry it on. In short, we absolutely love Figma, because it just works!"
    },
    {
      "tag": "h2",
      "html": "Figma vs. Sketch: Getting Started"
    },
    {
      "tag": "p",
      "html": "When using Figma for the first time, it’s hard to ignore how similar the interface is to Sketch, for us it was a welcomed feature as it felt like we were using an updated version of Sketch so the learning curve wasn’t too drastic."
    },
    {
      "tag": "p",
      "html": "When you open Figma app, you’ll be taken straight to the ‘recent’ section of the browser. Here you’ll see a few preloaded and fully editable files – you can copy any of these elements from these files into a new design if you wish."
    },
    {
      "tag": "p",
      "html": "There’s a few differences in terminology used also. In Sketch, you work with Artboards, where as you’ll work with Frames in Figma. What’s known as Symbols in Sketch is called Components in Figma. However this is just a matter of working and if, like us, you are familiar with Sketch, you’ll be able to jump right in to Figma and will find your way around in no time."
    },
    {
      "tag": "h2",
      "html": "Figma vs Sketch: Platform &amp; Performance"
    },
    {
      "tag": "p",
      "html": "One of the main differences between the two tools is that Figma is browser based, where as Sketch is solely app based and is only currently available on Apple computers. When it comes to collaborations Figma takes a huge advantage, teams can work on a project at the same time seamlessly, we’ve tested this over the last 12 or so months and we’ve never had an issue with it, it’s brilliant."
    },
    {
      "tag": "p",
      "html": "Figma is available as a desktop app on both <a href=\"https://www.figma.com/downloads/\">Mac and Windows</a> computers, however it has to be noted that without internet connection you won’t be able to open a new file, but how often do designers work offline these days?"
    },
    {
      "tag": "p",
      "html": "When comparing Figma and Sketch, you’d be forgiven for having some worries with the speed and reliability of a web-based tool and whether it will measure up in terms of power and performance, but again… we’ve been using Figma for over a year now and had no issues so far in terms of performance."
    },
    {
      "tag": "blockquote",
      "html": "“Comparing Sketch and Figma is like comparing Notepad and Google Docs.” Creative Director, Unfold"
    },
    {
      "tag": "h2",
      "html": "Figma vs. Sketch: Features and Functionality"
    },
    {
      "tag": "p",
      "html": "Now let’s jump in to some of the specific functions and features. As mentioned above, one area where Figma excels is the collaboration between teams. If you’re a UI designer working in a large team with many pieces of the puzzle, you’ll soon see that Figma is a great tool. It saves the need to communicate edits back and forth as each user can view them directly within the app, as and when they happen.<br><br>Not only is this a game-changer for remote teams, it also helps studios like ourselves to streamline the whole design process. Another advantage to Figma is that it is browser based, so if a developer wants to view a particular project there is no need to download an app to do so, they can simple log in to their Figma account right in their browser. Every project has its own URL, so file-sharing is quick and simple.<br><br>In terms of design tools, Figma offers a few features which are considerably better than the ones within Sketch. The grids and constraints allow for complete flexibility when it comes to creating fully responsive layouts. Sketch do offer this feature via their group resign feature but you’re only limited to four options, so it’s very basic."
    },
    {
      "tag": "h2",
      "html": "Artboards/Frames"
    },
    {
      "tag": "p",
      "html": "Both apps allow the user to create multiple artboards with custom grids, layouts and scaling contains within a single design file. The artboards in Sketch are pretty simple, each one represents a separate page. As a result, Sketch’s artboards are pretty standard."
    },
    {
      "tag": "p",
      "html": "Figma’s ‘Frames’ on the other hand, offer much more in terms of versatility. While Sketch only allows the user to create one dartboard per page, Figma encourages the use of multiple frames within another, which is known as nesting, <a href=\"https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma\">Learn more about Frames</a>. That means that designers can include separate frames for things like headers, footers, tabs, menus and lists etc. Since each frame is its own ‘artboard’ designers can explore using different grids and guides on each, allowing them to explore different possibilities per page."
    },
    {
      "tag": "h2",
      "html": "Figma features we absolutely love ❤️"
    },
    {
      "tag": "p",
      "html": "Now let's delve in to some of the features that Figma have that we can't get enough of. Where do we start, there are so many."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/An-all-in-one-program-to-replace-Sketch-and-Invision.jpg?w=1217&h=720&q=100&auto=format&fit=crop&dm=1642075104&s=ee0e0d197b2647ed9b26f1e328e6d958",
      "alt": "An all in one program to replace Sketch and Invision"
    },
    {
      "tag": "h3",
      "html": "An all in one program to replace Sketch and Invision"
    },
    {
      "tag": "p",
      "html": "Figma has been built with the whole product design process in mind. To create and collaborate on a design file. Prototype micro interactions throughout. Share a link to your Figma design or prototype. Gather feedback from the comments. And grab all the snippets of code and specs for the development process."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Migrate-your-design-files.jpg?w=1217&h=720&q=100&auto=format&fit=crop&dm=1642075230&s=491c74b5156d810a050f8e602e7c768d",
      "alt": "Migrate your design files"
    },
    {
      "tag": "h3",
      "html": "Migrate your design files"
    },
    {
      "tag": "p",
      "html": "Migration can be a pain. Luckily Figma has a built in feature that enables you to import your Sketch files straight in to the Figma app. The importer keeps all of your layers intact and even saves all of your symbols, transferring them to Figma components."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Design-responsively-with-Auto-Layout.gif?dm=1642075761",
      "alt": "Design responsively with Auto Layout"
    },
    {
      "tag": "h3",
      "html": "Design responsively with Auto Layout"
    },
    {
      "tag": "p",
      "html": "Figma's <a href=\"https://www.figma.com/blog/announcing-auto-layout/\">Auto Layout</a> feature works so well, it allows us to concentrate more on the design than moving things around."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Buttons:</strong> Each button can resize based on the text size within and lists can rearrange themselves when items are moved around.",
        "<strong>Stretch to fill:</strong> Auto Layout components stretch left and right or top and bottom for easier responsive designs.",
        "<strong>Design and development:</strong> Auto Layout has a feature where padding, direction, and spacing settings can easily translate in to code, making the developer handoffs easier."
      ]
    },
    {
      "tag": "img",
      "src": "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Automate-your-work-using-Plugins.gif?dm=1642076539",
      "alt": "Automate your work using Plugins"
    },
    {
      "tag": "h3",
      "html": "Automate your work using Plugins"
    },
    {
      "tag": "p",
      "html": "Remove repetitive task and bring in data with the use of <a href=\"https://www.figma.com/community/plugins\">Plugins</a>."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Plugins for everything:</strong> Stock imagery, flow diagrams,  icons, charts, color accessibility, and much more.",
        "<strong>Easy development:</strong> If you can build a website, you can build a plugin.",
        "<strong>Private plugins:</strong> Larger companies can develop and create plugins and keep them private within their organisation."
      ]
    },
    {
      "tag": "img",
      "src": "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/A-modern-pen-tool.gif?dm=1642585277",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "Design for the web made easy"
    },
    {
      "tag": "p",
      "html": "Figma has been built with every aspect of the web in mind, this is why there are so many features all in one program."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>A modern pen tool:</strong> Draw in any direction using Figma’s Vector Networks. With no need for connecting paths, or merging.",
        "<strong>Instant arc designs:</strong> Design pie charts, graphs, and many more things with relative ease, using the Arc tool."
      ]
    },
    {
      "tag": "p",
      "html": "Learn more about <a href=\"https://medium.com/@rajipurcell/figma-a-solid-ui-design-app-thats-finally-improved-the-pen-tool-6103fa7a64b3\">Figma's pen &amp; vector tools</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Designer-Developer-collaboration-made-easy.gif?dm=1642585949",
      "alt": "Designer / Developer collaboration has never been easier"
    },
    {
      "tag": "h3",
      "html": "Designer/Developer collaboration has never been easier"
    },
    {
      "tag": "p",
      "html": "Bring developers into your process early and often. Figma allows them to get the specs and assets they need with just a few clicks."
    },
    {
      "tag": "ul",
      "items": [
        "<strong>Unlimited viewers:</strong> Figma lets you invite as many team members as you want, and has the flexibility to add them as viewers or editors",
        "<strong>Inspect design filed:</strong> Any viewers you add to your Figma file can grab snippets of generated code for CSS, iOS, and Android.",
        "<strong>Easy export:</strong> Export any assets you like from the Figma file exactly as they appear in your design in any format you need and any size you need."
      ]
    },
    {
      "tag": "h2",
      "html": "Conclusion"
    },
    {
      "tag": "p",
      "html": "In short, we absolutely love Figma, it's fast, reliable, and is jam packed full of useful features which make designing an absolute breeze. Don't get me wrong, Sketch served a purpose and like I mentioned above, it was a significant upgrade from the programs we were using at the time. But it feels like it hasn't been able to keep up with the latest offerings which are seen in Figma. Who knows, maybe one day Sketch will have a huge upgrade which surpasses any of the existing software we use, but until then I think we're sticking with Figma."
    },
    {
      "tag": "p",
      "html": "<strong>Note: Assets used in the post are taken from <a href=\"https://www.figma.com/\">Figma</a></strong>"
    }
  ],
  "why-we-use-shopify": [
    {
      "tag": "p",
      "html": "At MadeByShape, no two projects are the same. We never know what to expect when a new enquiry drops into our inbox. We’ve worked with global brands but we’ve also worked with budding entrepreneurs just down the road to help them get their feet off the ground."
    },
    {
      "tag": "p",
      "html": "We don’t have a ‘type’ in the conventional sense, we don’t choose our projects based on sector or size. Our type is a business that shares the same values we do. So, we want to make sure we meet the needs of all our customers, and that means giving them the right eCommerce platform to grow their business on."
    },
    {
      "tag": "p",
      "html": "For businesses that need a no-fuss, out of the box, intuitive online shop, <a href=\"https://madebyshape.co.uk/shopify/\">Shopify</a> ticks a lot of boxes. This article will take a look at when and why the <a href=\"https://madebyshape.co.uk/web-development/\">web developers</a> at MadeByShape use Shopify, and what we consider when advising our clients."
    },
    {
      "tag": "ol",
      "items": [
        "eCommerce at an Affordable Price"
      ]
    },
    {
      "tag": "p",
      "html": "For clients, budget is one of the major factors that hold sway over any project. Sometimes we’ll be working with a client of a limited budget. This could be their first professionally made website, or their first venture online. The budget is tight, we get it. In line with our values, we want to help all businesses grow, no matter what budget we’re working with."
    },
    {
      "tag": "p",
      "html": "Because Shopify comes at such an affordable price it allows us some wiggle room when it comes to the price point. Here we have a platform where you get a free SSL, no additional server costs, and your pick of themes and templates that can be tweaked and customised."
    },
    {
      "tag": "p",
      "html": "This means less time spent custom building the design from the ground up and more time focusing on the little things. Shopify’s modest pricing structure is as follows:"
    },
    {
      "tag": "ul",
      "items": [
        "Basic: $29/month",
        "Shopify: $79/month",
        "Advanced: $299/month"
      ]
    },
    {
      "tag": "ol",
      "items": [
        "Straightforward Front End Development"
      ]
    },
    {
      "tag": "p",
      "html": "For our developers, Shopify is very straightforward to use. This is good because it means we can breeze swiftly through elements of a project that would need more time and consideration if it was more bespoke such as a Craft Commerce website."
    },
    {
      "tag": "p",
      "html": "For example, Shopify is a fully hosted platform. This means we can get stuck into design elements to make your brand stand out, rather than files and coding, putting more of your budget where you want it to be."
    },
    {
      "tag": "p",
      "html": "In addition to the plethora of themes that can be adopted and customised, Shopify offers an extensive range of plugins via the <a href=\"https://apps.shopify.com/\">Shopify App Store</a>. If there isn’t a feature already built into your website, there will almost always be a <a href=\"https://madebyshape.co.uk/web-design-blog/the-best-shopify-plugins\">Shopify plugin</a> to provide exactly what you need. All of these features make Shopify a very straightforward platform for front-end development."
    },
    {
      "tag": "h2",
      "html": "1. Out-of-the-Box Checkout"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=1d091dfda47eec75cf447ff5de865475",
      "alt": "Shopify checkout",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=320&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=6ae9a131d1bf04b926ee9e56ad3ecdbe 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=21891377d569d2e14160d44eeea4eb65 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=99ccdce8a9d07009336fd17895532943 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=1000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=53d62a4905ac30e44b5ee10c10fb8bcb 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=24a44f4cbbde03da4a0fd3d6e2f2d110 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=f8606137bed558e4b70a2574221714d4 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-checkout.jpeg?w=2000&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116030&s=1a63c5e9834a25f4193686f17ee5885f 2000w"
    },
    {
      "tag": "p",
      "html": "Shopify checkout"
    },
    {
      "tag": "p",
      "html": "One aspect of building an online shop that can take up time and budget is creating a checkout. For businesses that sell online, having a robust, intuitive checkout system is one of the top priorities. It’s not something that can or should ever be glossed over."
    },
    {
      "tag": "p",
      "html": "Sometimes we’re required to build custom checkouts for businesses that work in certain ways, but using <a href=\"https://help.shopify.com/en/manual/checkout-settings\">Shopify’s out-of-the-box checkout</a> can be a great alternative that is quick and easy to install (it comes as standard on all Shopify websites)."
    },
    {
      "tag": "p",
      "html": "Shopify’s checkout system is built to give businesses everything they need to convert customers and make sales. From adjustable shipping and tax fees to adding discount codes, Shopify’s checkout can be set up quickly. For clients, it’s also clear and easy to make minor adjustments in the CMS."
    },
    {
      "tag": "h2",
      "html": "2. Fast Turnaround"
    },
    {
      "tag": "p",
      "html": "It’s not just setting up a checkout that can be done in a jiffy. Another major <a href=\"https://madebyshape.co.uk/web-design-blog/the-benefits-of-using-shopify\">benefit of shopify</a> is a quick turnaround on websites as a whole compared with Craft Commerce which requires a little more time and effort. While we love how much freedom we have when making a Craft Commerce website, for some clients, time is of the essence, and they’re after a simpler solution."
    },
    {
      "tag": "p",
      "html": "It can take as little as one week to put a Shopify website together. Along with its cost-effectiveness, this makes Shopify a superb option in situations like these:"
    },
    {
      "tag": "ul",
      "items": [
        "Businesses working on a budget.",
        "Businesses that need to convert over from a problematic or non-functioning website.",
        "Businesses working towards a tight deadline such as a global event they want to be able to market at or during."
      ]
    },
    {
      "tag": "p",
      "html": "To get a better understanding of the process we take when creating a Shopify website, Tom explains it all in his article <a href=\"https://madebyshape.co.uk/web-design-blog/starting-a-shopify-website-with-us-a-step-by-step-guide/\">Starting a Shopify website with us - A step by step guide</a>."
    },
    {
      "tag": "h2",
      "html": "3. Freedom with Shopify 2.0 Themes"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=cb6bf446539cbff52b90089f02acab84",
      "alt": "Shopify themes 2",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=b7a83a49810dd6be58f23780c0d18900 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=026f81fb3d9d9794cc2099f11ee12cab 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=39fdd07234fd55f0c9971a306124e943 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=7190e5f465a9758604790a19c035be5e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=af201adb0f7a690998dea70743ffd83e 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=0c7774e45ef45bc02d94b743a300d529 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=a83b13b426ae34aed6a072bbc5f82292 2000w"
    },
    {
      "tag": "p",
      "html": "Shopify themes"
    },
    {
      "tag": "p",
      "html": "In June 2021, Shopify announced the release of <a href=\"https://shopify.dev/themes/os20\">Online Store 2.0</a>, a new selection of features and improvements that made themes easier to build and maintain—and more flexible to adapt."
    },
    {
      "tag": "p",
      "html": "We love Shopify’s new 2.0 themes and developer tools. The 2.0 update has improved content flexibility across Shopify websites and in turn, this gives us more freedom in both design and build."
    },
    {
      "tag": "p",
      "html": "Shopify’s selection of themes really helps to get the ball rolling if you’re not sure how you want your website to look. Here’s Mike’s rundown of some of the <a href=\"https://madebyshape.co.uk/web-design-blog/best-fashion-ecommerce-shopify-websites/\">best-looking fashion eCommerce Shopify websites</a> for inspiration."
    },
    {
      "tag": "h2",
      "html": "4. Range of Functionality with Apps"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=ae18bb79e51d1d3332e6403cb468e013",
      "alt": "Shopify app page",
      "srcset": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=320&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=059304271bab394ee8fe15dcd4dc4c17 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=3453eb0c025d9e54299cab9e63a71552 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=800&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=427768de2c2cd9438074dbe1e6352c4d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=1000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=0712470e573888d57588f99c172d9bd7 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=1200&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=b13f08f4ab9cc5795075f77a51ea5a59 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=1600&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=1f472a63753cd49d190326c8994930ff 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-page.png?w=2000&q=100&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116068&s=beec2d04ff8889eab979507088ed555f 2000w"
    },
    {
      "tag": "p",
      "html": "Shopify apps"
    },
    {
      "tag": "p",
      "html": "Apps or add-ons available through the <a href=\"https://apps.shopify.com/\">Shopify app store</a> allow our developers a broader range of functionality at a far more affordable cost than custom building these features. Shopify is known for its vast range of add-ons. In fact, it's one of the reasons many clients tell us they wish to switch to Shopify."
    },
    {
      "tag": "p",
      "html": "Many apps are built by Shopify itself, which is backed by excellent customer service if you ever have any issues with one. Third-party apps come with user ratings and extensive support information so you can be sure you know what you’re adding to the website. Tom gives a list of stand-out apps in his article <a href=\"https://madebyshape.co.uk/web-design-blog/a-look-at-shopify/\">A Look at Shopify</a> and you can read our definitive list of the <a href=\"https://madebyshape.co.uk/web-design-blog/the-best-shopify-plugins\">best Shopify Plugins</a> too."
    },
    {
      "tag": "h2",
      "html": "eCommerce Beyond Shopify"
    },
    {
      "tag": "p",
      "html": "All in all, Shopify is a really important addition to our menu when we discuss our clients’ needs and goals. It’s definitely a platform we’d recommend for clients with a smaller scale or simpler online offering, as well as those who want something a bit more straightforward and budget-conscious."
    },
    {
      "tag": "p",
      "html": "But as I said, Shopify isn’t the only eCommerce platform in our arsenal. Take a look at Jason’s review of <a href=\"https://madebyshape.co.uk/web-design-blog/shopify-vs-craft-commerce/\">Shopify vs Craft Commerce</a>, a more bespoke option. <a href=\"https://madebyshape.co.uk/craft-commerce/\">Craft Commerce</a> is our preferred eCommerce platform and we are a <a href=\"https://madebyshape.co.uk/craft-cms/\">Craft CMS verified partner</a>. I also talk about <a href=\"https://madebyshape.co.uk/web-design-blog/shopify-vs-woocommerce\">Shopify compared with WooCommerce</a> for those who want to know how the platforms stack up for WordPress."
    }
  ],
  "why-your-websites-logo-doesnt-need-to-be-bigger": [
    {
      "tag": "p",
      "html": "As a design studio, we get a lot of enquiries, we deal with a lot of clients… some new, some existing, and a common question asked during the design process is “Can you make my logo bigger?”."
    },
    {
      "tag": "p",
      "html": "We understand you take pride in your business, it’s logo and what it stands for — and you should. But there's some science behind the sizing of brand identity during an online experience. It's not just a case of, the bigger — the better."
    },
    {
      "tag": "p",
      "html": "We also understand that you've put time and effort into building a brand identity. It’s no surprise that you fear the thought of it being overlooked. However, your logo shouldn’t be the first thing people see. Let us explain why."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/Can-you-make-my-logo-bigger.jpg?w=3000&h=1450&q=100&auto=format&fit=crop&dm=1604419855&s=2ddd754243b64f52f6a40e75a2636dfc",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "🧐 So you think you want a bigger logo…"
    },
    {
      "tag": "p",
      "html": "In our combined 30+ years of industry experience here at Shape, we’ve found that those who request for a larger logo have these handful of reasons, which are:"
    },
    {
      "tag": "h3",
      "html": "Reason #1: You want to increase brand recognition"
    },
    {
      "tag": "p",
      "html": "One of the most common reasons for a client to ask us to make their logo bigger, they mention that the bigger the logo, the more memorable the company will be later on."
    },
    {
      "tag": "p",
      "html": "Most of the time, the request comes from the fact that the client can’t distinguish between a logo and a brand."
    },
    {
      "tag": "p",
      "html": "I think this is where you showcase the difference between a logo and brand identity. Not in the above section."
    },
    {
      "tag": "p",
      "html": "<em></em>Because at the end of the day, if the only thing a customer remembers about your company is a cute little graphic, you have a much bigger branding and marketing problem to deal with.<em><br></em>"
    },
    {
      "tag": "p",
      "html": "When clients/customers come to your site, you want them to find out what you do, what you sell, how your product/company will make their life easier or better, and you need to convey to them how they would need your product in their lives. Because without that message, what would make a client want to buy your product? What would make them revisit your website? What would be the lasting memory of your company?"
    },
    {
      "tag": "p",
      "html": "If you really want your website to stand out amongst your competitors, you need a crystal clear message on how your company can impact your customers’ lives. It will be those results which the client remembers — not on how big your logo was on their screen."
    },
    {
      "tag": "p",
      "html": "When you decide to create a website, every single element on the website contributes to your company’s reputation. And none of them should be overshadowed by your huge logo."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-119.jpg?w=3000&h=2000&q=100&auto=format&fit=crop&dm=1604334270&s=2a4a2cd6b22e56b4b6770fabc33c9471",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "Reason #2: You don’t trust your designer"
    },
    {
      "tag": "p",
      "html": "Brand recognition isn't the only reason a client may want to see their logo supersized when designing their site. Sometimes, whether consciously or subconsciously, the real issue is that you don’t fully trust the web designer you hired."
    },
    {
      "tag": "p",
      "html": "We get it. We know that you've poured lots of energy, money and time into making the logo what it is, and you want to show it off as much as you can."
    },
    {
      "tag": "p",
      "html": "You have no doubt spent countless hours in search of a suitable web design agency to take on your project, you've scrolled through social media feeds, looked at more studio websites than you care to admit."
    },
    {
      "tag": "p",
      "html": "And then you hire one. Not just anyone — the <em>best</em> one. The one which convinced you to task them with your project."
    },
    {
      "tag": "p",
      "html": "When they present designs to you for approval, you can bet your bottom dollar they believe this to be the best solution for your project, there is not one design fits all approach, they have done their research into your market, read through your brief and fully understand where you want to go with your website."
    },
    {
      "tag": "p",
      "html": "It is for this reason that the best thing you can do is trust the experts to do their job."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-154.jpg?w=3000&h=2000&q=100&auto=format&fit=crop&dm=1604333978&s=814638f42c3a52d84f8b6841d7a62b91",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "How to choose a logo size 🙌"
    },
    {
      "tag": "p",
      "html": "When choosing a reputable design agency or designer, you can rest assure that the designer will know what they're doing, they should be able to explain why they made the sizing choices for elements throughout the website."
    },
    {
      "tag": "p",
      "html": "And most of the time, that choice boils down to balance and hierarchy."
    },
    {
      "tag": "p",
      "html": "The average height of a website logo is typically between 20px and 30px, while the width often varies depending on how long the brand name is. See how <a href=\"https://blondehedgehog.com/\">Blonde Hedgehog</a> uses their logotype in their navigation bar below:"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/blonde-hedgehog-logo-size.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604412964&s=435f1c0cb9915f1bb3132e31999a6da4",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "Balance"
    },
    {
      "tag": "p",
      "html": "Your website is made up of carefully structured elements which are scaled relative to each other to give the overall page balance."
    },
    {
      "tag": "p",
      "html": "Balance isn't just about making everything the same size, it's about keeping each element in the right proportion to each other throughout the site so that the elements which are most important get noticed first. Your logo should be big enough to be recognised by the user, but not too big that it takes up too much space which will get in the way of the other design elements."
    },
    {
      "tag": "p",
      "html": "If everything was the same size, nothing would stand out, and this would effect conversion rates massively."
    },
    {
      "tag": "p",
      "html": "Take the below example... 👇this was a little fun project I decided to do in my spare time, note how your eye is focused on the main heading \"Funeral Plans...\", So you know what they do, then the second thing you'll notice is the form, which is an important aspect of any business like the below, it's all about conversion rates."
    },
    {
      "tag": "p",
      "html": "The complicated nav has been split in 2 important links on show, with their contact phone number quite prominent in the nav, non important links i.e About, Contact are in a hamburger menu."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/coop-balance.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604412818&s=6eefebff095c25a7d4664835bcf41f1c",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "Hierarchy"
    },
    {
      "tag": "p",
      "html": "Let's not get balance and hierarchy mixed up, balance is about how your website elements look relative to each other, hierarchy is the order at which they get the users' attention. This is especially important when it comes to your logo size, because you want to get this important information \"above the fold\" when the user lands on your website: high enough that the users see it without scrolling on initial load."
    },
    {
      "tag": "p",
      "html": "Take <a href=\"https://wiseupnetworks.com/\">Wiseup</a> for example, the aim of the site is to get people to book sessions with a mentor. But first they are required to find a suitable mentor, this is done by a 3 tier search. So hierarchy is vitally important for the user to be able to understand the website, understand how to search, and then be able to digest a lot of information to get to the correct result."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/Wiseup-hierarchy.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604401277&s=65dc5d76331bbf180f96ce50daf2e30e",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "3 reasons to keep your logo on the small side 👌"
    },
    {
      "tag": "p",
      "html": "OK let's go deeper, keep an open mind and try to see it from the design agency point of view, we want your brand to succeed just as much as you do. Do you honestly think a web design agency would suggest something if it wasn't (in their professional opinion) correct?"
    },
    {
      "tag": "h3",
      "html": "1. Customer-focused design"
    },
    {
      "tag": "p",
      "html": "Keeping your logo on the smaller side creates a professional feel to your design, helps with the overall aesthetics of your website making it easier for the user to navigate through the site."
    },
    {
      "tag": "p",
      "html": "If your products or services are as good as we know they are, there is no need to present them with an oversized logo in order to sell them."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/Dribbble-new-minimal-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604329898&s=11bcb230278e9b30122122bfa26da342",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "2. More space for elements that provide value"
    },
    {
      "tag": "p",
      "html": "Another benefit of keeping your logo size in proportion to your site design, is that it frees up space below, which helps to free up more space for the elements which sell your product or service."
    },
    {
      "tag": "p",
      "html": "Don’t get me wrong, your logo is an important aspect to your website, it helps them recognise who they’re dealing with. But with that in mind, is it really the most important thing on the site?"
    },
    {
      "tag": "p",
      "html": "After all, your logo isn’t what your customer has visited your website to buy — your products and services are. The smaller your logo, the more space you have to place the more important elements above the fold which can be filled with informative information and plenty of call to actions which will help increase the conversion rate of your website."
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/Logo-Bigger-side-by-side-comparison.jpg?w=2220&h=1035&q=100&auto=format&fit=crop&dm=1604399604&s=3ba87eac4f4ae6e3ec15663f8592e59b",
      "alt": ""
    },
    {
      "tag": "h3",
      "html": "3. DECREASE your logo size, but INCREASE the breathing room"
    },
    {
      "tag": "p",
      "html": "The more white space there is around certain elements, the more each one stands out when scrolling through your website. If you want your logo to be more noticeable, maybe it's a case of reducing the size and giving it more white space to sit inside... it may need a little more more breathing room to that the content is easily digested by the user, with no conflict surrounding."
    },
    {
      "tag": "p",
      "html": "White space is very important on any design, be it print or screen based, white space allows breathing space for the aspects of the design you want users to focus on."
    },
    {
      "tag": "p",
      "html": "\"White space\" refers to the parts of your website which doesn't have any elements, the gutters down the sides of the page, the space in between sections, these all help to provide the user with bite-sized chunks helping them to digest what you're trying to portray. It can also help with the balance issues we discussed earlier"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/white-space.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1597751557&s=1a7a493be36e9196f974887f34e0c3f6",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "Brand recognition"
    },
    {
      "tag": "p",
      "html": "Some of the most successful companies even decide to minimise their navigation upon scroll... <a href=\"https://www.topshop.com/\">Topshop</a> even dith their logo!!... Again showing that brand recognition isn't always about the logo. It's about your company as a whole, the colours, the fonts, the look and feel, and the products/services you're selling."
    },
    {
      "tag": "p",
      "html": "Below are a few examples of minimised logos upon scroll 👌"
    },
    {
      "tag": "p",
      "html": "<strong>Topshop</strong><br><a href=\"https://www.topshop.com/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/topshop-scroll-1.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604413869&s=091e3f406aa2ff429116fe50ae175ced",
      "alt": ""
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/topshop-scroll-2.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604413540&s=ed243802874db70771996ebd4ef22609",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Puma</strong><br><a href=\"https://eu.puma.com/uk/en/home\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/puma-scroll-1.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604400242&s=39c5960836cc58785045487768aa098d",
      "alt": ""
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/puma-scroll-2.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604400258&s=b758f53a4d969406ecdcee790003bf11",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "Maybe you're still not convinced? 🧐"
    },
    {
      "tag": "p",
      "html": "Maybe you have gotten to this point in this blog post and you’re still not convinced, maybe you're still thinking \"But if my logo is too small, users won't remember my brand?\"... Let’s take a look at some of the worlds most successful and biggest brands and have a look at the size of their logo on their websites. 👇"
    },
    {
      "tag": "p",
      "html": "<strong>Apple</strong><br><a href=\"https://www.apple.com/uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/apple-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604417044&s=19ebbdb503155fd5ba587a0e89b06d15",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Nike</strong><br><a href=\"https://www.nike.com/gb/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/nike-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604400209&s=0a78d5a976e2a42542934142551b0600",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Adidas</strong><br><a href=\"https://www.adidas.co.uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/adidas-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604399311&s=1f9fbf860956dad9143b16b22505058a",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Microsoft</strong><br><a href=\"https://www.microsoft.com/en-gb\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/microsoft-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604413715&s=d4b67d08dfcc80548412ec533855e988",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Ebay</strong><br><a href=\"https://www.ebay.co.uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/ebay-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604399902&s=090cd77913c81cb24ff924beae631eab",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Samsung</strong><br><a href=\"https://www.samsung.com/uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/samsung-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604412664&s=9011ccf21d2e5ed33f5f91064b8ca9ff",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Toyota</strong><br><a href=\"https://www.toyota.co.uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/toyota-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604399127&s=558d3593cf268258129f6dfe5f42af40",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Mercedes-Benz</strong><br><a href=\"https://www.mercedes-benz.co.uk/passengercars.html?group=all&amp;subgroup=see-all&amp;view=BODYTYPE\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/mercedes-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604400726&s=4dfb1adb3cd5c10819432e982562432f",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>McDonald’s</strong><br><a href=\"https://www.mcdonalds.com/gb/en-gb.html\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/mcdonalds-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604399869&s=c2d26344ce0796a0a4aed29709dc1ba1",
      "alt": ""
    },
    {
      "tag": "p",
      "html": "<strong>Disney</strong><br><a href=\"https://disney.co.uk/\">Visit Website</a>"
    },
    {
      "tag": "img",
      "src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Make-my-logo-bigger/disney-minimal-mockup.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604330657&s=c1aca1197e4b70b45a5155c19b5a9ac7",
      "alt": ""
    },
    {
      "tag": "h2",
      "html": "Conclusion"
    },
    {
      "tag": "p",
      "html": "In conclusion, if you feel your logo is too small - it may not just a case of increasing the size. The answer may be to decrease it in size and allow for more breathing room to allow the user to digest that content easily."
    },
    {
      "tag": "p",
      "html": "Still have questions? We’d be more than happy to have a chat with you about your project, <a href=\"https://madebyshape.co.uk/contact/\">get in touch</a> today."
    }
  ]
};
