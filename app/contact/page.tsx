"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Contact
          </span>
          <h1>Get in touch</h1>
          <p>
            Tell us about your project and we&apos;ll come back to you with
            the next steps. We reply to every message.
          </p>
        </div>
      </section>

      <section className="contact">
        <div className="container">
          <div className="contact-wrap">
            <div className="contact-info">
              <a className="contact-line" href="tel:01942894596">
                <span>Phone</span>
                01942 894 596
              </a>
              <a className="contact-line" href="mailto:hello@madebyshape.co.uk">
                <span>Email</span>
                hello@madebyshape.co.uk
              </a>
              <p>
                MadeByShape, Gibfield Enterprise Centre, 1 Gibfield Park
                Avenue, Atherton, Manchester M46 0SU, United Kingdom
              </p>
              <p>
                <a
                  href="https://what3words.com/topped.little.pirate"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ///topped.little.pirate
                </a>
              </p>
              <p>
                We work with clients all over the UK — all over the world in
                fact. So location does not matter. All of our staff work from
                home at the moment, and occasionally go into the studio. So
                it&apos;s quicker to email us and organise a time for a
                discussion, rather than just ringing the studio number.
              </p>
            </div>

            {sent ? (
              <div className="form-success">
                <h3>Thanks — message received.</h3>
                <p>
                  We&apos;ll reply within one business day. If it&apos;s urgent,
                  call us on{" "}
                  <a href="tel:01942894596">01942 894 596</a>.
                </p>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" type="text" required placeholder="Jane Smith" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required placeholder="jane@company.com" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" type="tel" placeholder="01942 000 000" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" placeholder="Company Ltd" />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="message">Tell us about your project</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="What are you building? Who is it for? When do you need it?"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Good to know
          </span>
          <h2 className="section-title">Before you get in touch</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Timelines</h3>
              <p>
                Timelines depend on the spec of the website project, but here
                are some guidelines: Shopify projects take around 4 weeks,
                Craft CMS projects take a minimum of 5 weeks, Craft Commerce
                projects take a minimum of 8 weeks, and branding projects take
                around 4 weeks.
              </p>
            </div>
            <div className="faq-item">
              <h3>Pricing</h3>
              <p>
                Unfortunately, we don&apos;t have set project prices. Every
                brief we work on has different requirements which alters the
                spec of the job. So, once we&apos;ve received the brief, we can
                give you an indication of the cost and timescale.
              </p>
            </div>
            <div className="faq-item">
              <h3>Who do we work with?</h3>
              <p>
                We work with a range of clients, from start-up brands to large
                global organisations such as the NHS and Blackberry. If you
                want to improve your brand online, we want to work with you.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do we outsource anything?</h3>
              <p>
                The only aspects we outsource (but offer full project
                management to the client on) are: Photography, Videography and
                Social Media Campaigns.
              </p>
            </div>
            <div className="faq-item">
              <h3>Payment terms</h3>
              <p>
                We usually do 50% upfront, 25% on design sign-off, and 25% on
                build. But these terms can be discussed — we are flexible.
              </p>
            </div>
            <div className="faq-item">
              <h3>Revisions</h3>
              <p>
                As many as you want. But we guide you through this process and
                ask for your feedback at certain stages.
              </p>
            </div>
            <div className="faq-item">
              <h3>Calls and meetings</h3>
              <p>
                Yes of course, we can schedule a traditional phone call or
                Zoom meeting. All of our staff work from home at the moment,
                and occasionally go into the studio.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
