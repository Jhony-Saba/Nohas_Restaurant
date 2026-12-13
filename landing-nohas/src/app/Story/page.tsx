"use client";

import "intersection-observer";
import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import{useCurrentPath} from "../components/PathIndex";

import "./story.module.css";

export default function AboutPage() {
const videoRef = useRef<HTMLVideoElement>(null);
 const pathname = useCurrentPath();
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  useEffect(() => {
    const video = videoRef.current;
 console.log(inView)
    if (!video) return;

    if (inView && pathname === "/Story") {
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    return () => {
      video.pause();
    };
  }, [inView, pathname]);

  
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="story-hero">
        <div className="story-hero-content">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h1>Our Story</h1>
          <p>
            A taste of tradition, made with love.
            Discover the heart behind Noha&apos;s Kitchen.
          </p>
        </div>
      </section>

      {/* Our Beginning */}
      <section className="story-intro section-container">
        <div className="story-image"  ref={ref}>
       <video
  src="/images/story/Kibbeh.mp4"
  ref={videoRef}
  loop
  
  playsInline
  preload="none"
  poster="/images/home/hero.jpeg"
  aria-label="Traditional Lebanese kibbeh preparation"
  className="about-video"
/>
        </div>

        <div className="story-text">
          <span className="eyebrow">FROM OUR KITCHEN</span>
          <h2>More Than Just Homemade Food</h2>

          <p>
            Welcome to Noha&apos;s Kitchen, a small kitchen in Bziza,
            Koura, where the warmth of Lebanese hospitality meets
            the flavors of homemade cooking.
          </p>

          <p>
            We believe that good food is about more than taste.
            It carries memories, brings people together, and makes
            every meal feel special.
          </p>

          <p>
            Inspired by the richness of Lebanese culinary traditions,
            we prepare homemade dishes with care, bringing authentic
            flavors from our kitchen to your table.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="story-philosophy">
        <div className="section-container philosophy-content">
          <span className="eyebrow">WHAT WE BELIEVE IN</span>
          <h2>Made with Care, Inspired by Tradition</h2>

          <p>
            At Noha&apos;s Kitchen, we value the little things that
            make homemade food special: familiar flavors, thoughtful
            preparation, and the feeling of sharing something made
            with care.
          </p>

          <p>
            From savory pastries to beloved Lebanese favorites,
            every dish reflects our appreciation for traditional
            homemade cooking.
          </p>

          <span className="story-quote">
            “The best meals are the ones made with love and shared
            with the people who matter.”
          </span>
        </div>
      </section>

      {/* Our Values */}
      <section className="story-values section-container">
        <div className="section-heading">
          <span className="eyebrow">THE NOHA&apos;S KITCHEN WAY</span>
          <h2>What Makes Us Special</h2>
          <p>
            The values behind every homemade dish we prepare.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-card">
            <span className="value-icon">♡</span>
            <h3>Made with Love</h3>
            <p>
              Every dish is prepared with attention, patience,
              and care.
            </p>
          </article>

          <article className="value-card">
            <span className="value-icon">✿</span>
            <h3>Authentic Flavors</h3>
            <p>
              Celebrating the familiar tastes and traditions
              of Lebanese homemade food.
            </p>
          </article>

          <article className="value-card">
            <span className="value-icon">✧</span>
            <h3>Homemade Goodness</h3>
            <p>
              Food inspired by the warmth and comfort of
              home cooking.
            </p>
          </article>

          <article className="value-card">
            <span className="value-icon">⌂</span>
            <h3>Made for Sharing</h3>
            <p>
              Bringing people together through food and
              meaningful moments.
            </p>
          </article>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="story-cta">
        <span className="eyebrow">FROM OUR KITCHEN TO YOUR TABLE</span>
        <h2>Bring Home the Taste of Tradition</h2>
        <p>
          Explore our homemade Lebanese favorites and find
          something delicious to share.
        </p>
        <Link href="/menu" className="story-button">
          Explore Our Menu
          <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
