import Image from "next/image";
import Link from "next/link";
import { bar } from "@/lib/bar";
import { prochainesScenes } from "@/lib/dates";

// Recalcule les prochaines dates toutes les heures.
export const revalidate = 3600;

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-bg transition hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-semibold text-cream transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export default function Home() {
  const dates = prochainesScenes(4);
  const next = dates[0];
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

      {/* ───────── Navigation ───────── */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-cream/10 bg-bg/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="font-display text-xl font-bold text-gold">
            La Viennoise
          </a>
          <ul className="hidden items-center gap-7 text-sm text-cream-muted md:flex">
            <li><a className="hover:text-gold" href="#karaoke">Karaoké</a></li>
            <li><a className="hover:text-gold" href="#scene-ouverte">Scène ouverte</a></li>
            <li><a className="hover:text-gold" href="#ambiance">Ambiance</a></li>
            <li><a className="hover:text-gold" href="#infos">Infos</a></li>
          </ul>
          <Link
            href="/evenements"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-bg hover:bg-gold-light"
          >
            S&apos;inscrire
          </Link>
        </nav>
      </header>

      <main id="top">
        {/* ───────── Hero ───────── */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-0">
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

          <div className="relative mx-auto w-full max-w-6xl px-5">
            <p className="rise mb-4 text-sm font-medium uppercase tracking-[0.25em] text-gold">
              Café-bar · {bar.ville} · {bar.region}
            </p>
            <h1 className="font-display rise rise-2 max-w-3xl text-5xl font-bold leading-[1.05] text-cream sm:text-6xl md:text-7xl">
              Ici, on chante.
              <br />
              <span className="text-gold">Ici, on joue.</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg text-cream/85">
              Soirées <strong className="text-cream">karaoké</strong> déchaînées et{" "}
              <strong className="text-cream">scène ouverte</strong> chaque 3
              <sup>e</sup> vendredi du mois : amène ta guitare, ta voix, ou juste ta bonne humeur.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <a href="#scene-ouverte" className={`${btnPrimary} glow`}>
                🎸 Prochaine scène ouverte
              </a>
              <a href="#karaoke" className={btnGhost}>
                🎤 Le karaoké
              </a>
            </div>
          </div>
        </section>

        {/* ───────── Bandeau prochaine date ───────── */}
        <section className="border-y border-gold/30 bg-wine">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-center sm:flex-row sm:text-left">
            <p className="text-lg">
              <span className="mr-2">🎶</span>
              Prochaine scène ouverte :{" "}
              <strong className="capitalize text-gold-light">{next.complet}</strong> dès{" "}
              {bar.sceneOuverte.heureAffichee}
            </p>
            <span className="rounded-full bg-bg/50 px-4 py-1.5 text-sm font-semibold text-gold">
              {quand}
            </span>
          </div>
        </section>

        {/* ───────── Karaoké ───────── */}
        <section id="karaoke" className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
                Karaoké
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                Tu chantes faux ?
                <br />
                <span className="text-gold">Tant mieux, on aussi.</span>
              </h2>
              <p className="mt-6 text-lg text-cream-muted">
                Le karaoké de La Viennoise, c&apos;est la soirée où personne ne juge et où tout le bar
                reprend le refrain. Des classiques français aux tubes internationaux, des slows
                d&apos;un autre temps aux hymnes qu&apos;on hurle en chœur : il y en a pour tous
                les goûts, et tous les niveaux.
              </p>
              <ul className="mt-8 space-y-3 text-cream">
                {[
                  "Des milliers de titres, en français et en anglais",
                  "Inscription au bar, un micro et c'est à toi",
                  "Entre amis, entre collègues, ou en solo : tout le monde est bienvenu",
                  "Une ambiance chaleureuse, et zéro pression",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 text-gold">♪</span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 inline-block rounded-xl border border-gold/40 bg-bg-card px-5 py-3 text-gold-light">
                📅 {bar.karaoke.quand}
              </p>
            </div>

            <div className="relative rounded-3xl bg-gradient-to-br from-wine to-bg-card p-10 text-center ring-1 ring-gold/20">
              <div className="text-8xl" aria-hidden>🎤</div>
              <p className="font-display mt-6 text-3xl font-bold text-gold-light">
                « Le micro est à toi. »
              </p>
              <p className="mt-3 text-cream-muted">
                Fais-toi plaisir, fais plaisir aux autres. La salle fera le reste.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── Scène ouverte ───────── */}
        <section id="scene-ouverte" className="bg-bg-card py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
                Scène ouverte
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                Chaque 3<sup className="text-3xl">e</sup> vendredi du mois,{" "}
                <span className="text-gold">la scène est à vous.</span>
              </h2>
              <p className="mt-6 text-lg text-cream-muted">
                Musiciens, chanteurs, poètes, débutants ou confirmés : montez sur scène et
                partagez quelques morceaux devant un public curieux et bienveillant. La sono, les
                micros et la batterie sont sur place. Il suffit de venir avec son instrument.
              </p>
            </div>

            {/* Prochaines dates */}
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dates.map((d, i) => (
                <li
                  key={d.iso}
                  className={`rounded-2xl p-6 ring-1 ${
                    i === 0
                      ? "bg-wine ring-gold/60"
                      : "bg-bg ring-cream/10"
                  }`}
                >
                  {i === 0 && (
                    <span className="mb-3 inline-block rounded-full bg-gold px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-bg">
                      Prochaine
                    </span>
                  )}
                  <time dateTime={d.iso} className="block">
                    <span className="font-display block text-6xl font-bold leading-none text-gold">
                      {d.jour}
                    </span>
                    <span className="mt-1 block text-xl capitalize text-cream">{d.mois}</span>
                  </time>
                  <p className="mt-3 text-sm text-cream-muted">
                    Vendredi · dès {bar.sceneOuverte.heureAffichee}
                  </p>
                </li>
              ))}
            </ol>

            {/* Comment ça marche + CTA */}
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {[
                ["1", "Tu t'inscris", "En ligne en 30 secondes, ou directement au bar le soir même."],
                ["2", "Tu montes sur scène", "Quelques morceaux, ton style, ta façon. L'accueil est garanti."],
                ["3", "Le public vote", "Chacun peut soutenir ses artistes préférés de la soirée."],
              ].map(([n, t, p]) => (
                <div key={n} className="flex gap-4">
                  <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-xl font-bold text-bg">
                    {n}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{t}</h3>
                    <p className="mt-1 text-cream-muted">{p}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/evenements" className={btnPrimary}>
                🎸 Je m&apos;inscris pour jouer
              </Link>
              <Link href="/evenements" className={btnGhost}>
                Voir le programme & voter
              </Link>
            </div>
          </div>
        </section>

        {/* ───────── Ambiance ───────── */}
        <section id="ambiance" className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-gold/20">
              <Image
                src="/ambiance.jpg"
                alt="La salle de La Viennoise avec sa scène éclairée en bleu"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-[50%_75%]"
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
                L&apos;ambiance
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                Un café-bar <span className="text-gold">avec du caractère.</span>
              </h2>
              <p className="mt-6 text-lg text-cream-muted">
                Pierres apparentes, vitraux colorés, tableaux aux murs et lumière tamisée : La
                Viennoise a une âme. On y vient boire un verre entre amis, on y reste pour la
                musique.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-cream">
                {["🍺 Bières & vins", "🥃 Cocktails & shots", "🎵 Musique live", "🤝 Ambiance conviviale"].map((t) => (
                  <li key={t} className="rounded-xl bg-bg-card px-4 py-3 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── Fidélité ───────── */}
        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-wine via-wine-light/60 to-bg-card p-10 ring-1 ring-gold/30 md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
                  Club fidélité
                </p>
                <h2 className="font-display text-3xl font-bold md:text-4xl">
                  Plus tu bois, plus tu gagnes. <span aria-hidden>🎡</span>
                </h2>
                <p className="mt-4 max-w-xl text-lg text-cream/85">
                  Avec ton numéro de téléphone, cumule tes consommations et tente ta chance à la
                  roue : réductions, shots, boissons offertes… et peut-être le jackpot.
                </p>
              </div>
              <Link href="/client" className={btnPrimary}>
                Tenter ma chance
              </Link>
            </div>
          </div>
        </section>

        {/* ───────── Infos pratiques ───────── */}
        <section id="infos" className="border-t border-cream/10 bg-bg-card py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
              Infos pratiques
            </p>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Viens nous voir</h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-bg p-6 ring-1 ring-cream/10">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
                  📍 Adresse
                </h3>
                <p className="text-lg">{bar.nom}</p>
                <p className="text-cream-muted">{bar.adresse || `${bar.ville} (FR), Suisse`}</p>
                {bar.googleMaps && (
                  <a
                    href={bar.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-gold underline-offset-4 hover:underline"
                  >
                    Itinéraire →
                  </a>
                )}
              </div>

              <div className="rounded-2xl bg-bg p-6 ring-1 ring-cream/10">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
                  🕗 Horaires
                </h3>
                {bar.horaires.length > 0 ? (
                  <dl className="space-y-1.5">
                    {bar.horaires.map((h) => (
                      <div key={h.jours} className="flex justify-between gap-4">
                        <dt className="text-cream-muted">{h.jours}</dt>
                        <dd>{h.heures}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-cream-muted">
                    Scène ouverte : 3<sup>e</sup> vendredi du mois, dès {bar.sceneOuverte.heureAffichee}.
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-bg p-6 ring-1 ring-cream/10">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
                  💬 Contact
                </h3>
                <ul className="space-y-2">
                  {bar.telephone && (
                    <li>
                      <a className="hover:text-gold" href={`tel:${bar.telephone.replace(/\s/g, "")}`}>
                        {bar.telephone}
                      </a>
                    </li>
                  )}
                  {bar.email && (
                    <li>
                      <a className="hover:text-gold" href={`mailto:${bar.email}`}>{bar.email}</a>
                    </li>
                  )}
                  {bar.instagram && (
                    <li>
                      <a className="hover:text-gold" href={bar.instagram} target="_blank" rel="noopener noreferrer">
                        Instagram
                      </a>
                    </li>
                  )}
                  {bar.facebook && (
                    <li>
                      <a className="hover:text-gold" href={bar.facebook} target="_blank" rel="noopener noreferrer">
                        Facebook
                      </a>
                    </li>
                  )}
                  {!bar.telephone && !bar.email && !bar.instagram && !bar.facebook && (
                    <li className="text-cream-muted">Passe nous voir au bar !</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 px-5 py-10 text-center text-sm text-cream-muted">
        <p className="font-display text-lg text-gold">La Viennoise · {bar.ville}</p>
        <p className="mt-2">
          Karaoké & scène ouverte ·{" "}
          <Link className="hover:text-gold" href="/evenements">Événements</Link> ·{" "}
          <Link className="hover:text-gold" href="/client">Club fidélité</Link>
        </p>
        <p className="mt-4 text-xs opacity-70">
          L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.
        </p>
      </footer>
    </>
  );
}
