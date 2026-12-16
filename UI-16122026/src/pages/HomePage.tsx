import { useState } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="topNav fixed left-0 top-0 z-50 w-full bg-red-200 p-2">
        <div className="relative flex min-h-10 items-center justify-center">
          <button
            type="button"
            className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="top-navigation-links"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={isMenuOpen ? "M6 18 18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
          <div
            id="top-navigation-links"
            className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-center gap-3 bg-red-200 py-3 md:static md:flex md:w-auto md:flex-row md:gap-5 md:bg-transparent md:py-0`}
          >
            <a href="#section1" onClick={() => setIsMenuOpen(false)}>
              click to scroll section 1
            </a>
            <a href="#section2" onClick={() => setIsMenuOpen(false)}>
              click to scroll section 2
            </a>
            <a href="#section3" onClick={() => setIsMenuOpen(false)}>
              click to scroll section 3
            </a>
          </div>
        </div>
      </nav>

      <section className="sectionContent h-dvh py-12 px-4 bg-green-200" id="section1">
        <h1 className="headTitle text-64 text-red-500 font-bold">Section 1</h1>
        <h2 className="subTitle text-40 text-orange-500 font-semibold">Subheading</h2>
        <h3 className="cardTitle text-24 font-medium">Section Title</h3>
        <p className="desc text-16">Paragraph content</p>
        <span className="smallDesc text-14">Description</span>
      </section>
      <section className="sectionContent h-dvh py-12 px-4 bg-blue-200" id="section2">
        <h1 className="headTitle text-64 text-red-500 font-bold">Section 2</h1>
        <h2 className="subTitle text-40 text-orange-500 font-semibold">Subheading</h2>
        <h3 className="cardTitle text-24 font-medium">Section Title</h3>
        <p className="desc text-16">Paragraph content</p>
        <span className="smallDesc text-14">Description</span>
      </section>
      <section className="sectionContent h-dvh py-12 px-4 bg-yellow-200" id="section3">
        <h1 className="headTitle text-64 text-red-500 font-bold">Section 3</h1>
        <h2 className="subTitle text-40 text-orange-500 font-semibold">Subheading</h2>
        <h3 className="cardTitle text-24 font-medium">Section Title</h3>
        <p className="desc text-16">Paragraph content</p>
        <span className="smallDesc text-14">Description</span>
      </section>
    </>
  );
}
