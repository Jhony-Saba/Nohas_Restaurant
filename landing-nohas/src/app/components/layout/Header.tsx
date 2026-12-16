import "./Header.module.css";
import { siteConfig } from "@/config/siteConfig";
export function Header({ children }: { children: React.ReactNode }) {
  const whatsappLink = `https://wa.me/961${siteConfig.contact.whatsApp.number}`;

  return (
    <header className="header">
      <div className="logo">
        <h1>{siteConfig.brand.name}</h1>
        <p>{siteConfig.brand.slogan}</p>
      </div>
      <div className="navigation">{children}</div>
      <a className="orderButton" target="_blank" href={whatsappLink}>
        {siteConfig.button.orderNow}
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}