import Image from "next/image";
import Link from "next/link";
import { bar } from "@/lib/bar";
import { aujourdhuiIso, infoDate, prochainesScenes } from "@/lib/dates";

// Recalcule la prochaine date toutes les heures.
export const revalidate = 3600;

export default function Home() {
  const [next] = prochainesScenes(1);
  const quand =
    next.joursRestants === 0
      ? "ce soir"
      : next.joursRestants === 1
        ? "demain"
        : `dans ${next.joursRestants} jours`;

  // Calendrier : 3e vendredis (calculés) + dates de karaoké (config), triés.
  const today = aujourdhuiIso();
  const agenda = [
    ...prochainesScenes(6).map((d) => ({ iso: d.iso, type: "Scène ouverte", heure: bar.sceneOuverte.heureAffichee })),
    ...bar.karaoke.dates
      .filter((k) => k.date >= today)
      .map((k) => ({ iso: k.date, type: "Karaoké", heure: k.heure })),
  ]
    .sort((a, b) => a.iso.localeCompare(b.iso))
    .slice(0, 8);

  const maps =
    bar.googleMaps ||
    (bar.adresse
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${bar.nom} ${bar.adresse}`)}`
      : "");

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
      streetAddress: bar.exemple ? undefined : bar.adresse || undefined,
      addressLocality: bar.ville,
      addressCountry: "CH",
    },
    telephone: bar.exemple ? undefined : bar.telephone || undefined,
    sameAs: [bar.instagram, bar.facebook].filter(Boolean),
  };

  return (
    <div className="vt min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {bar.exemple && (
        <p className="bg-[var(--vt-orange)] px-4 py-1.5 text-center text-xs font-semibold text-[#1a0d02]">
          Version de démonstration : prix, dates de karaoké et coordonnées sont des exemples.
        </p>
      )}
      <header className="vt-wrap flex items-baseline justify-between gap-4 py-6">
        <a href="#top" className="vt-display text-xl no-underline">
          La Viennoise
        </a>
        <nav className="vt-label flex gap-5">
          <a href="#agenda" className="hover:text-[var(--vt-ink)]">Agenda</a>
          <a href="#carte" className="hover:text-[var(--vt-ink)]">Carte</a>
          <a href="#contact" className="hover:text-[var(--vt-ink)]">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero : le texte à gauche, la photo cadrée à droite */}
        <section className="vt-wrap grid items-end gap-10 pb-20 pt-8 md:grid-cols-[1.1fr_0.9fr] md:pt-16">
          <div>
            <p className="vt-label mb-6">Karaoké · Scène ouverte</p>
            <h1 className="vt-display text-[clamp(3rem,9vw,6.5rem)]">
              Le micro
              <br />
              est ouvert.
            </h1>
            <p className="mt-8 max-w-md text-lg text-[var(--vt-muted)]">
              Un café-bar de Bulle où l&apos;on vient chanter, jouer, ou écouter ceux qui osent. Pierre
              apparente, vitraux, scène au fond de la salle.
            </p>
            <a href="#scene-ouverte" className="vt-btn mt-8">
              Prochaine date : {next.jour} {next.moisCourt}
            </a>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
            <Image
              src="/ambiance.jpg"
              alt="La salle de La Viennoise : murs en pierre, vitraux et scène éclairée en bleu"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_85%]"
            />
          </div>
        </section>

        {/* Programme : une liste, pas des cartes */}
        <section id="karaoke" className="vt-wrap pb-6">
          <h2 className="vt-label mb-6">Au programme</h2>

          <div className="vt-row">
            <h3 className="vt-display text-4xl">Karaoké</h3>
            <div>
              <p className="max-w-xl text-lg">
                Des classiques français aux tubes qu&apos;on reprend en chœur. Tu t&apos;inscris au bar,
                on t&apos;appelle, le micro est à toi. Personne ne juge.
              </p>
              <p className="mt-3 text-[var(--vt-muted)]">{bar.karaoke.quand}</p>
            </div>
          </div>

          <div id="scene-ouverte" className="vt-row">
            <h3 className="vt-display text-4xl">
              Scène
              <br />
              ouverte
            </h3>
            <div>
              <p className="max-w-xl text-lg">
                Chaque 3<sup>e</sup> vendredi du mois, dès {bar.sceneOuverte.heureAffichee}. Musiciens,
                chanteurs, débutants ou confirmés : viens jouer quelques morceaux. Sono, micros et
                batterie sur place.
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 bg-[var(--vt-surface)] p-6">
                <time dateTime={next.iso} className="vt-display text-[var(--vt-orange)]">
                  <span className="block text-7xl">{next.jour}</span>
                  <span className="block text-2xl capitalize">{next.mois}</span>
                </time>
                <p className="pb-1">
                  <span className="first-letter:uppercase inline-block">{next.complet}</span>, {quand}.
                  <br />
                  <span className="text-[var(--vt-muted)]">Dès {bar.sceneOuverte.heureAffichee}.</span>
                </p>
              </div>

              <Link href="/evenements" className="vt-btn mt-6">
                S&apos;inscrire pour jouer
              </Link>
            </div>
          </div>
        </section>

        {/* Agenda */}
        <section id="agenda" className="vt-wrap pb-6">
          <div className="vt-row">
            <h2 className="vt-display text-4xl">Agenda</h2>
            <ol>
              {agenda.map((e) => {
                const d = infoDate(e.iso);
                return (
                  <li key={e.iso + e.type} className="flex items-baseline gap-4 border-b border-[var(--vt-line)] py-3 first:pt-0 last:border-0">
                    <time dateTime={e.iso} className="w-36 shrink-0 first-letter:uppercase sm:w-48">
                      {d.jourSemaine.slice(0, 3)}. {d.jour} {d.mois}
                    </time>
                    <span className="flex-1 font-semibold">{e.type}</span>
                    <span className="text-[var(--vt-muted)]">{e.heure}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Carte des boissons */}
        <section id="carte" className="vt-wrap pb-6">
          <div className="vt-row">
            <div>
              <h2 className="vt-display text-4xl">Carte</h2>
              <p className="vt-label mt-3">Prix en CHF</p>
            </div>
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {bar.carte.map((c) => (
                <div key={c.titre}>
                  <h3 className="vt-label mb-3 text-[var(--vt-orange)]">{c.titre}</h3>
                  <ul>
                    {c.items.map((i) => (
                      <li key={i.nom} className="flex items-baseline gap-3 py-1">
                        <span>{i.nom}</span>
                        <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.2em] border-b border-dotted border-[var(--vt-line)]" />
                        <span className="tabular-nums">{i.prix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* La salle */}
        <section id="salle" className="vt-wrap pb-6">
          <div className="vt-row">
            <h2 className="vt-display text-4xl">La salle</h2>
            <div className="grid items-end gap-6 sm:grid-cols-[minmax(0,18rem)_1fr]">
              <div className="relative aspect-[2/3] overflow-hidden">
                <Image
                  src="/flechettes.jpg"
                  alt="La borne de fléchettes électronique de La Viennoise"
                  fill
                  sizes="(min-width: 640px) 18rem, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="max-w-sm text-lg">
                Pierre apparente, vitraux, scène au fond. Et une borne de fléchettes pour patienter
                entre deux morceaux.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="vt-wrap pb-20">
          <div className="vt-row">
            <h2 className="vt-display text-4xl">Contact</h2>
            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <div>
                <dt className="vt-label mb-1">Adresse</dt>
                <dd>
                  {bar.nom}
                  <br />
                  {bar.adresse || bar.ville}
                  {maps && (
                    <>
                      <br />
                      <a className="vt-link" href={maps} target="_blank" rel="noopener noreferrer">
                        Itinéraire
                      </a>
                    </>
                  )}
                </dd>
              </div>
              {bar.horaires.length > 0 && (
                <div>
                  <dt className="vt-label mb-1">Horaires</dt>
                  {bar.horaires.map((h) => (
                    <dd key={h.jours} className="flex justify-between gap-4 sm:max-w-xs">
                      <span>{h.jours}</span>
                      <span className="text-[var(--vt-muted)]">{h.heures}</span>
                    </dd>
                  ))}
                </div>
              )}
              {(bar.telephone || bar.email) && (
                <div>
                  <dt className="vt-label mb-1">Nous joindre</dt>
                  {bar.telephone && (
                    <dd>
                      {bar.contactNom && <>{bar.contactNom} · </>}
                      <a className="vt-link" href={`tel:${bar.telephone.replace(/\s/g, "")}`}>{bar.telephone}</a>
                    </dd>
                  )}
                  {bar.email && (
                    <dd>
                      <a className="vt-link" href={`mailto:${bar.email}`}>{bar.email}</a>
                    </dd>
                  )}
                </div>
              )}
              {(bar.instagram || bar.facebook) && (
                <div>
                  <dt className="vt-label mb-1">Suivre</dt>
                  {bar.instagram && (
                    <dd>
                      <a className="vt-link" href={bar.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                    </dd>
                  )}
                  {bar.facebook && (
                    <dd>
                      <a className="vt-link" href={bar.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                    </dd>
                  )}
                </div>
              )}
            </dl>
          </div>
        </section>
      </main>

      <footer className="vt-wrap pb-10 text-xs text-[var(--vt-muted)]">
        <p className="border-t border-[var(--vt-line)] pt-6">
          L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.
        </p>
      </footer>
    </div>
  );
}
