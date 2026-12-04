import  { useState } from "react";

const books = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    tag: "Fable & Philosophy",
    image: "/books/alchemist.png",
    position: "rotate-[-10deg] translate-y-10",
    zIndex: "z-10",
    accent: "rgba(217, 164, 119, 0.35)",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    tag: "Behavioral Psychology",
    image: "/books/atomic-habits.png",
    position: "rotate-[-5deg] translate-y-3",
    zIndex: "z-20",
    accent: "rgba(212, 175, 55, 0.35)",
  },
  {
    id: 3,
    title: "Ikigai",
    author: "Héctor García",
    tag: "Longevity & Purpose",
    image: "/books/ikigai.webp",
    position: "-translate-y-2",
    zIndex: "z-30",
    accent: "rgba(126, 168, 190, 0.35)",
  },
  {
    id: 4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    tag: "Personal Finance",
    image: "/books/rich-dad.png",
    position: "rotate-[5deg] translate-y-3",
    zIndex: "z-20",
    accent: "rgba(155, 114, 207, 0.35)",
  },
  {
    id: 5,
    title: "Deep Work",
    author: "Cal Newport",
    tag: "Focus & Mastery",
    image: "/books/deep-work.png",
    position: "rotate-[10deg] translate-y-10",
    zIndex: "z-10",
    accent: "rgba(92, 148, 189, 0.35)",
  },
];

function BookShowcase() {
  const [hoveredBook, setHoveredBook] = useState(null);

  return (
    <section className="relative mx-auto my-20 w-full max-w-6xl overflow-hidden rounded-3xl border border-[#E6DFD3]/80 bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#EDE5D8] px-6 py-20 shadow-[0_20px_60px_-15px_rgba(48,40,32,0.08)]">
      
      {/* Subtle architectural grid / texture overlay */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(#302820 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top Editorial Header */}
      <div className="relative z-10 mb-14 text-center">
        <span className="inline-block rounded-full border border-[#D4C5AE] bg-white/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A6A58] backdrop-blur-sm">
          Curated Reading List
        </span>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#231D18] sm:text-4xl">
          Timeless Ideas, Bound in Ink
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#6E6256]">
          Hover over a volume to inspect the edition and explore key takeaways.
        </p>
      </div>

      {/* Dynamic Ambient Spotlight Glow */}
      <div
        className="pointer-events-none absolute bottom-12 left-1/2 h-44 w-[70%] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{
          backgroundColor: hoveredBook
            ? hoveredBook.accent
            : "rgba(217, 164, 119, 0.28)",
        }}
      />

      {/* Books Fan Container */}
      <div className="group/shelf relative z-20 mx-auto flex max-w-4xl items-end justify-center pt-6 pb-8">
        {books.map((book) => {
          const isHovered = hoveredBook?.id === book.id;

          return (
            <div
              key={book.id}
              onMouseEnter={() => setHoveredBook(book)}
              onMouseLeave={() => setHoveredBook(null)}
              className={`
                ${book.position}
                ${book.zIndex}
                group/book
                relative
                -mx-2.5 sm:-mx-3
                w-[21%]
                max-w-[195px]
                shrink-0
                cursor-pointer
                transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover/shelf:opacity-75
                hover:!z-50
                hover:!-translate-y-8
                hover:!rotate-0
                hover:!scale-110
                hover:!opacity-100
              `}
            >
              {/* Floating Metadata Pill on Hover */}
              <div
                className={`
                  pointer-events-none absolute -top-14 left-1/2 z-50 w-max -translate-x-1/2
                  rounded-xl border border-white/60 bg-[#231D18]/90 px-3.5 py-1.5 text-center
                  shadow-xl backdrop-blur-md transition-all duration-300
                  ${isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}
                `}
              >
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#D9A477]">
                  {book.tag}
                </p>
                <p className="text-xs font-semibold text-[#FAF8F5]">
                  {book.title}
                </p>
              </div>

              {/* Ground Contact Shadow */}
              <div className="absolute -bottom-4 left-3 right-3 h-4 rounded-full bg-[#1F1914]/35 blur-md transition-all duration-500 group-hover/book:-bottom-7 group-hover/book:scale-90 group-hover/book:bg-[#1F1914]/20" />

              {/* Realistic Page Block (Right Edge) */}
              <div
                className="absolute -right-[7px] top-[3px] bottom-[3px] w-[10px] rounded-r-[3px] border-y border-r border-[#C9B99F]/60 shadow-inner"
                style={{
                  background:
                    "repeating-linear-gradient(to right, #EFE6D5 0px, #FFFDF9 1.5px, #DFD2BC 3px)",
                }}
              />

              {/* Hardcover Spine Wrap (Left Edge) */}
              <div className="absolute -left-[5px] top-[2px] bottom-[2px] w-[7px] rounded-l-[4px] bg-gradient-to-r from-[#1A1512]/60 via-[#302820]/30 to-transparent" />

              {/* Front Cover Wrapper */}
              <div className="relative overflow-hidden rounded-[4px] bg-[#231D18] ring-1 ring-black/10 shadow-[6px_14px_28px_rgba(35,29,24,0.28)] transition-shadow duration-500 group-hover/book:shadow-[12px_28px_45px_rgba(35,29,24,0.38)]">
                
                {/* Cover Image */}
                <img
                  src={book.image}
                  alt={book.title}
                  className="block aspect-[2/3] w-full object-cover"
                />

                {/* Authentic Hardcover Hinge Crease (Left side indentation) */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/35 via-white/15 to-transparent" />

                {/* Subtle Ambient Lighting Gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/25 opacity-80" />

                {/* Interactive Specular Light Sweep on Hover */}
                <div className="pointer-events-none absolute -inset-full top-0 block -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover/book:left-full group-hover/book:opacity-100" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Shelf Horizon Line */}
      <div className="relative mx-auto mt-2 h-[1px] w-3/4 bg-gradient-to-r from-transparent via-[#C7B8A1] to-transparent" />
    </section>
  );
}

export default BookShowcase;