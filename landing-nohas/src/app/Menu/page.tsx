"use client";

import { useEffect, useState } from "react";
import { MenuData } from "./MenuData";
import  "./page.module.css";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(MenuData[0]?.slug ?? "");
  // Function responsible for detecting which category
  // is currently visible while the user scrolls.
useEffect(() => {
  const updateActiveCategory = () => {
    const activeOffset = 190;

    let currentCategory = MenuData[0]?.slug ?? "";

    for (const category of MenuData) {
      const section = document.getElementById(category.slug);

      if (
        section &&
        section.getBoundingClientRect().top <= activeOffset
      ) {
        currentCategory = category.slug;
      }
    }

    // Cross-browser bottom detection
    const scrollElement = document.scrollingElement;

    if (scrollElement) {
      const isAtBottom =
        scrollElement.scrollTop + window.innerHeight >=
        scrollElement.scrollHeight - 10;

      if (isAtBottom) {
        currentCategory =
          MenuData[MenuData.length - 1]?.slug ?? currentCategory;
      }
    }

    setActiveCategory(currentCategory);
  };

  updateActiveCategory();

  window.addEventListener("scroll", updateActiveCategory, {
    passive: true,
  });

  window.addEventListener("resize", updateActiveCategory);

  window.visualViewport?.addEventListener(
    "resize",
    updateActiveCategory
  );

  return () => {
    window.removeEventListener("scroll", updateActiveCategory);
    window.removeEventListener("resize", updateActiveCategory);

    window.visualViewport?.removeEventListener(
      "resize",
      updateActiveCategory
    );
  };
}, []);

  return (
    <main className="menuPage ">
      <header className="hero">
        <p className="eyebrow">Made with care, shared with love</p>
        <h1>Our Menu</h1>
        <p className="heroDescription">
          Discover the comforting flavors of homemade Lebanese cooking.
        </p>
      </header>

      <nav className="categoryNav" aria-label="Menu categories">
        <div className="categoryNavInner">
          {MenuData.map((category) => (
            <a
            key={category.id}
className={`categoryLink ${
  activeCategory === category.slug
    ? "categoryLinkActive"
    : ""
}`}
              href={`#${category.slug}`}
              aria-current={activeCategory === category.slug ? "location" : undefined}
            >
              {category.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="menuContent">
        {MenuData.map((category) => (
          <section
            className="categorySection"
            key={category.id}
            id={category.slug}
            aria-labelledby={`${category.slug}-heading`}
          >
            <div className="sectionHeading">
              <p className="sectionEyebrow">From our kitchen</p>
              <h2 id={`${category.slug}-heading`}>{category.name}</h2>
              <p className="categoryDescription">{category.description}</p>
            </div>

            <div className="menuGrid">
              {category.products.map((product) => (
                <article className="menuCard" key={product.id}>
                  <div className="productHeading">
                    <h3>{product.name}</h3>
                    <span className="productUnit">/{product.unit}</span>
                  </div>
                  <p className="productDescription">{product.description}</p>
                  <div className="productDetails">
                    <span>{product.storage}</span>
                    <span>{product.preparation.replaceAll("-", " ")}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
