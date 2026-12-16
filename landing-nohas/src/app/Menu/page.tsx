"use client";
import "intersection-observer";
import { useEffect, useState } from "react";
import { MenuData } from "./MenuData";
import  "./page.module.css";
import { useInView } from "react-intersection-observer";
export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(MenuData[0]?.slug ?? "");
  // Function responsible for detecting which category
  // is currently visible while the user scrolls.

  


  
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
      <FoodSection category={category} setActiveCategory={setActiveCategory} key={category.id}/>
         
        ))}
      </div>
    </main>
  );
}
interface FoodSectionProps {
  category: (typeof MenuData)[number];
  setActiveCategory: (slug: string) => void;
}

function FoodSection({ category,setActiveCategory,}: FoodSectionProps) {
  const { ref, inView } = useInView({
    rootMargin: "-150px 0px -150px 0px",
    threshold: 0,
  });
  useEffect(() => {
   
    if (inView) {
      
      setActiveCategory(category.slug);
    }
  }, [inView, category.slug, setActiveCategory]);

  return (
    <section
      ref={ref}
      className="categorySection"
      id={category.slug}
      aria-labelledby={`${category.slug}-heading`}
    >
      <div className="sectionHeading">
        <p className="sectionEyebrow">From our kitchen</p>

        <h2 id={`${category.slug}-heading`}>
          {category.name}
        </h2>

        <p className="categoryDescription">
          {category.description}
        </p>
      </div>

      <div className="menuGrid">
        {category.products  .filter((product) => product.isAvailable)
        .map((product) => (
          
          <article className="menuCard" key={product.id}>
            <div className="productHeading">
              <h3>{product.name}</h3>
              <span className="productUnit">{product.unitNumber}/{product.unit}</span>
            </div>

            <p className="productDescription">
              {product.description}
            </p>

            <div className="productDetails">
              <span>{product.storage}</span>
              <span>
                {product.preparation.replaceAll("-", " ")}
              </span>
            </div>
            <div className="productPrice">
              <span>{product.price} $</span>
            </div>
          </article>
        ))}
      </div>
       </section>
  );
}




