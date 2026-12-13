import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Noha's Kitchen in Bziza, Koura. Call, message us on WhatsApp, or get directions to our kitchen.",
};

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.location.fullAddress,
)}`;

export default function ContactPage() {
  const phoneLink = `tel:${siteConfig.contact.phone.number.replace(/[^\d+]/g, "")}`;
  const whatsappLink = `https://wa.me/961${siteConfig.contact.whatsApp.number}`;

  return (
    <main className="contactPage">
      <header className="hero">
        <p className="eyebrow">We&apos;d love to hear from you</p>
        <h1>Come say hello</h1>
        <p className="heroDescription">
          Questions about our homemade Lebanese dishes? Give us a call or send
          us a message. We&apos;re happy to help.
        </p>
      </header>

      <section className="contactSection" aria-labelledby="contact-title">
        <div className="sectionHeading">
          <p className="sectionEyebrow">Get in touch</p>
          <h2 id="contact-title">How can we help?</h2>
          <p>Choose the easiest way to reach Noha&apos;s Kitchen.</p>
        </div>

        <div className="contactGrid">
          <a className="contactCard" href={phoneLink}>
            <span className="icon" aria-hidden="true">☎</span>
            <span className="cardLabel">Call us</span>
            <span className="cardValue">
              {siteConfig.contact.phone.number}
            </span>
            <span className="cardAction">
              Give us a call <span aria-hidden="true">→</span>
            </span>
          </a>

          <a
            className="contactCard"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="icon" aria-hidden="true">✉</span>
            <span className="cardLabel">WhatsApp</span>
            <span className="cardValue">Send us a message</span>
            <span className="cardAction">
              Chat with us <span aria-hidden="true">→</span>
            </span>
          </a>

          <a
            className="contactCard"
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="icon" aria-hidden="true">⌖</span>
            <span className="cardLabel">Visit us</span>
            <span className="cardValue">
              {siteConfig.location.fullAddress}
            </span>
            <span className="cardAction">
              Get directions <span aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </section>

      <section className="visitSection" aria-labelledby="visit-title">
        <div className="visitContent">
          <p className="sectionEyebrow">Find our kitchen</p>
          <h2 id="visit-title">A little taste of home, in Bziza.</h2>
          <p>
            We&apos;re based in {siteConfig.location.village},{" "}
            {siteConfig.location.district}, {siteConfig.location.region}. Open
            the map for directions and come find us.
          </p>
          <a
            className="directionsButton"
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mapFrame">
          <iframe
            src={siteConfig.location.KitchengoogleMaps}
            title="Map showing Noha's Kitchen in Bziza, Koura"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}