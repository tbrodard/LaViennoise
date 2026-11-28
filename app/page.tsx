import Image from "next/image";
import Link from "next/link";
import { bar } from "@/lib/bar";
import { prochainesScenes } from "@/lib/dates";

// Recalcule la prochaine date toutes les heures.
export const revalidate = 3600;

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-bg transition hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-semibold text-cream transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export default function Home() {
  const [next] = prochainesScenes(1);
  const quand =
    next.joursRestants === 0
      ? "C'est ce soir !"
      : next.joursRestants === 1
        ? "C'est demain !"
        : `Dans ${next.joursRestants} jours`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: `${bar.nom} — ${bar.ville}`,
    description:
      "Café-bar à Bulle : soirées karaoké et scène ouverte pour musiciens chaque 3e vendredi du mois.",
    url: bar.url,
    image: `${bar.url}/ambiance.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: bar.adresse || undefined,
      addressLocality: bar.ville,
      addressCountry: "CH",
    },
    telephone: bar.telephone || undefined,
    sameAs: [bar.instagram, bar.facebook].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="fixed inset-x-0 top-0 z-30 border-b border-cream/10 bg-bg/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="font-display text-xl font-bold text-gold">
            La Viennoise
          </a>
          <Link
            href="/evenements"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-bg hover:bg-gold-light"
          >
            S&apos;inscrire
          </Link>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative flex min-h-[85svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-0">
          <Image
            src="/ambiance.jpg"
            alt="L'intérieur de La Viennoise : murs en pierre, vitraux et scène bleutée"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_88%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/80 via-transparent to-transparent" />

          <div className="relative mx-auto w-full max-w-5xl px-5">
            <p className="rise mb-4 text-sm font-medium uppercase tracking-[0.25em] text-gold">
              Café-bar · {bar.ville}
            </p>
            <h1 className="font-display rise rise-2 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
              Ici, on chante.
              <br />
              <span className="text-gold">Ici, on joue.</span>
            </h1>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <a href="#scene-ouverte" className={btnPrimary}>
                🎸 Scène ouverte
              </a>
              <a href="#karaoke" className={btnGhost}>
                🎤 Karaoké
              </a>
            </div>
          </div>
        </section>

        {/* Karaoké */}
        <section id="karaoke" className="mx-auto max-w-5xl px-5 py-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">Karaoké</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Le micro est à toi. <span className="text-gold">🎤</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-cream-muted">
            Des classiques français aux tubes qu&apos;on hurle en chœur : personne ne juge, tout le
            bar reprend le refrain. Inscris-toi au bar et c&apos;est à toi.
          </p>
          <p className="mt-6 inline-block rounded-xl border border-gold/40 bg-bg-card px-5 py-3 text-gold-light">
            📅 {bar.karaoke.quand}
          </p>
        </section>

        {/* Scène ouverte */}
        <section id="scene-ouverte" className="bg-bg-card py-20">
          <div className="mx-auto max-w-5xl px-5">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
              Scène ouverte
            </p>
            <h2 className="font-display text-4xl font-bold md:text-5xl">
              Chaque 3<sup className="text-3xl">e</sup> vendredi du mois,{" "}
              <span className="text-gold">la scène est à vous.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-cream-muted">
              Musiciens, chanteurs, débutants ou confirmés : viens jouer quelques morceaux devant un
              public bienveillant. Sono et micros sur place.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6 rounded-2xl bg-wine p-6 ring-1 ring-gold/50">
              <time dateTime={next.iso} className="font-display text-gold">
                <span className="block text-6xl font-bold leading-none">{next.jour}</span>
                <span className="block text-xl capitalize text-cream">{next.mois}</span>
              </time>
              <div>
                <p className="text-lg">
                  Prochaine soirée : <strong className="capitalize">{next.complet}</strong> dès{" "}
                  {bar.sceneOuverte.heureAffichee}
                </p>
                <p className="mt-1 text-sm font-semibold text-gold">{quand}</p>
              </div>
            </div>

            <Link href="/evenements" className={`${btnPrimary} mt-8`}>
              🎸 Je m&apos;inscris pour jouer
            </Link>
          </div>
        </section>

        {/* Infos */}
        <section id="infos" className="mx-auto max-w-5xl px-5 py-20">
          <h2 className="font-display text-3xl font-bold">Viens nous voir</h2>
          <ul className="mt-6 space-y-2 text-lg text-cream-muted">
            <li>📍 {bar.adresse || `${bar.nom}, ${bar.ville}`}</li>
            {bar.telephone && (
              <li>
                📞{" "}
                <a className="hover:text-gold" href={`tel:${bar.telephone.replace(/\s/g, "")}`}>
                  {bar.telephone}
                </a>
              </li>
            )}
            {bar.horaires.map((h) => (
              <li key={h.jours}>
                🕗 {h.jours} : {h.heures}
              </li>
            ))}
            {bar.googleMaps && (
              <li>
                <a className="text-gold hover:underline" href={bar.googleMaps} target="_blank" rel="noopener noreferrer">
                  Itinéraire →
                </a>
              </li>
            )}
            {bar.instagram && (
              <li>
                <a className="text-gold hover:underline" href={bar.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            )}
            {bar.facebook && (
              <li>
                <a className="text-gold hover:underline" href={bar.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </section>
      </main>

      <footer className="border-t border-cream/10 px-5 py-8 text-center text-xs text-cream-muted">
        <p>L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.</p>
      </footer>
    </>
  );
}
