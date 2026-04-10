import Link from "next/link";

const TEAM = [
  {
    name: "Jemima Whitcombe",
    role: "Editor",
    bio: "Former music editor at The Wire. Lives in south-east London and argues about jazz pressings at a volume the neighbours have learned to ignore.",
  },
  {
    name: "Finn Ó Conchobhair",
    role: "Scotland & North",
    bio: "Ran a Glasgow fanzine for eight years. Covers everything from Inverness down to Liverpool and has a specific, complicated taste in techno.",
  },
  {
    name: "Priya Bannerjee",
    role: "Reviews & research",
    bio: "Writes for Loud And Quiet and Bandcamp Daily. Grew up in Leicester, got a proper music education in a Bristol basement, and remembers the names of everyone behind every counter.",
  },
];

export default function AboutPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-16 pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
        Our story
      </p>
      <h1
        className="mt-3 text-[48px] md:text-[64px] tracking-tight text-[var(--ink)] leading-[0.98]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        Why we made Groove Atlas
      </h1>

      <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-[var(--ink)]">
        <p>
          Groove Atlas started, as these things do, with a bad list.
          Specifically: a &ldquo;Top 50 UK record shops&rdquo; listicle
          someone had rewritten from a Reddit thread and put behind a
          cookie wall. Three of the shops on it were closed. One was a
          guitar shop. The rest of the list was obvious — every major
          city, the same five names.
        </p>
        <p>
          We wanted something better. A directory written by people who
          had actually been into the shops. Not a list of every record
          shop in the country — we couldn&apos;t keep that honest — but
          the ones we&apos;d put ourselves out to visit again. The ones
          you&apos;d tell a friend about. The ones you&apos;d send a
          friend far out of their way to see.
        </p>
        <p>
          Every shop in Groove Atlas has been visited by one of us before
          it was written up. No scraped data. No paid placements. No
          listings that exist because an algorithm decided they should.
          If it&apos;s in here, one of three people below has been in it,
          and can tell you — within reason — what was on the walls the
          day they went.
        </p>
        <p>
          What makes a shop worth listing? There isn&apos;t a rulebook.
          But the pattern is usually this: it&apos;s the shop a local
          sends visitors to. The staff know the stock. The prices are
          fair. The selection says something about the people who own
          it. It doesn&apos;t have to be legendary — some of our
          favourites are small, scrappy, and two years old — but it has
          to have a point of view.
        </p>
        <p>
          Owners, managers, and staff of shops in the directory can
          claim their listing to keep it accurate. Readers can submit
          shops we should know about. We read every submission, and if
          the shop fits, one of us will plan a visit. Sometimes those
          visits take a few months. Sometimes they take a year. We&apos;re
          building this slowly on purpose — a dozen good recommendations
          beat a thousand bad ones.
        </p>
        <p>
          That&apos;s it, really. We&apos;re not trying to be exhaustive.
          We&apos;re trying to be worth reading.
        </p>
      </div>

      <section className="mt-16">
        <h2
          className="text-[28px] tracking-tight text-[var(--ink)]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Who runs it
        </h2>
        <ul className="mt-6 space-y-8">
          {TEAM.map((t) => (
            <li key={t.name}>
              <h3
                className="text-[20px] text-[var(--ink)]"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 700,
                }}
              >
                {t.name}
              </h3>
              <p className="mt-0.5 text-[13px] text-[var(--warm-grey)]">
                {t.role}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
                {t.bio}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap items-center gap-4">
        <Link
          href="/submit"
          className="inline-flex items-center justify-center h-11 px-5 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[14px] font-semibold"
        >
          Submit a shop →
        </Link>
        <Link
          href="/shops"
          className="inline-flex items-center justify-center h-11 px-5 rounded-sm border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)]/5 text-[14px] font-semibold"
        >
          Browse the directory →
        </Link>
      </div>
    </article>
  );
}
