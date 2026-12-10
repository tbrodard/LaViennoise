import Image from "next/image";
import Link from "next/link";
import { bar } from "@/lib/bar";
import { aujourdhuiIso, infoDate, prochainesScenes, prochainsKaraokes } from "@/lib/dates";

// Recalcule les dates toutes les heures.
export const revalidate = 3600;

export default function Home() {
  // Agenda : karaoké (2e vendredi) + scène ouverte (3e vendredi), calculés et triés.
  const today = aujourdhuiIso();
  const agenda = [
    ...prochainsKaraokes(5).map((d) => ({ iso: d.iso, type: "Karaoké", heure: bar.karaoke.heureAffichee })),
    ...prochainesScenes(5).map((d) => ({ iso: d.iso, type: "Scène ouverte", heure: bar.sceneOuverte.heureAffichee })),
  ]
    .filter((e) => e.iso >= today)
    .sort((a, b) => a.iso.localeCompare(b.iso))
    .slice(0, 8);

  const next = agenda[0];
  const nextInfo = infoDate(next.iso);
  const jours = Math.round((Date.parse(next.iso) - Date.parse(today)) / 86_400_000);
  const quand = jours === 0 ? "Ce soir" : jours === 1 ? "Demain" : `Dans ${jours} jours`;
  const tel = bar.telephone.replace(/\s/g, "");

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
        <p className="pane-orange mb-[var(--gap)] px-4 py-1.5 text-center text-xs font-bold">
          Version de démonstration : les horaires d&apos;ouverture sont des exemples.
        </p>
      )}

      <div className="vt-grid">
        {/* En-tête */}
        <header className="flex items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="vt-d flex items-center gap-3 text-lg no-underline">
            <span className="vt-mark" aria-hidden />
            La Viennoise
          </a>
          <nav className="vt-lbl hidden gap-5 sm:flex">
            <a href="#agenda">Agenda</a>
            <a href="#carte">Carte</a>
            <a href="#contact">Contact</a>
          </nav>
          {tel && (
            <a href={`tel:${tel}`} className="vt-lbl pane-orange px-3 py-2 no-underline sm:hidden">
              Appeler
            </a>
          )}
        </header>

        {/* Hero : 3 panneaux, comme une vitre */}
        <main id="top" className="vt-grid">
          <section className="vt-grid vt-hero">
            <div className="vt-pane pane-blue flex flex-col justify-end gap-8 pt-24 md:pt-28">
              <p className="vt-lbl">Café-bar · {bar.ville} · Karaoké &amp; scène ouverte</p>
              <h1 className="vt-d text-[clamp(2.4rem,10vw,5.5rem)]">
                Le micro est ouvert.
              </h1>
            </div>

            <div className="vt-pane pane-paper">
              <p className="vt-lbl">
                Prochaine soirée · {quand}
              </p>
              <p className="vt-d mt-3 text-[clamp(2.2rem,8vw,4.2rem)]">{nextInfo.courte}</p>
              <p className="mt-2 text-lg font-semibold">
                {next.type}{next.heure ? ` dès ${next.heure}` : ""} · {bar.adresse || bar.ville}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {next.type === "Scène ouverte" && (
                  <Link href="/evenements" className="vt-btn hot">
                    S&apos;inscrire pour jouer
                  </Link>
                )}
                {tel && (
                  <a href={`tel:${tel}`} className="vt-btn alt">
                    Appeler{bar.contactNom ? ` ${bar.contactNom.split(" ")[0]}` : ""}
                  </a>
                )}
                {maps && (
                  <a href={maps} target="_blank" rel="noopener noreferrer" className="vt-btn alt">
                    Itinéraire
                  </a>
                )}
              </div>
            </div>

            <div className="vt-photo">
              {/* Cadrage sur la scène : le plafond et le bas de la photo (clients) sont coupés */}
              <div className="absolute inset-x-0 top-[-83%] h-[220%] md:top-[-49%] md:h-[175%]">
                <Image
                  src="/ambiance.jpg"
                  alt="La salle de La Viennoise : murs en pierre, vitraux et scène éclairée en bleu"
                  fill
                  priority
                  sizes="(min-width: 56rem) 45vw, 100vw"
                  className="object-cover object-[45%_50%]"
                />
              </div>
            </div>
          </section>

          <div className="vt-checker" aria-hidden />

          {/* Programme */}
          <section className="vt-grid vt-two">
            <div className="vt-pane pane-ink">
              <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">Karaoké</h2>
              <p className="mt-5 max-w-md text-lg">
                Des classiques français aux tubes qu&apos;on reprend en chœur. Tu t&apos;inscris au bar,
                on t&apos;appelle, le micro est à toi. Personne ne juge.
              </p>
              <p className="vt-lbl mt-6 text-[var(--orange)]">{bar.karaoke.quand}</p>
            </div>
            <div className="vt-pane pane-ink">
              <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">
                Scène
                <br />
                ouverte
              </h2>
              <p className="mt-5 max-w-md text-lg">
                Chaque 3<sup>e</sup> vendredi du mois, dès {bar.sceneOuverte.heureAffichee}. Musiciens,
                chanteurs, débutants ou confirmés : viens jouer quelques morceaux. Sono, micros et
                batterie sur place.
              </p>
              <Link href="/evenements" className="vt-btn hot mt-6">
                S&apos;inscrire pour jouer
              </Link>
            </div>
          </section>

          {/* Agenda */}
          <section id="agenda" className="vt-pane pane-sand">
            <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">Agenda</h2>
            <ol className="mt-8">
              {agenda.map((e) => {
                const d = infoDate(e.iso);
                return (
                  <li
                    key={e.iso + e.type}
                    className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t-2 border-[var(--ink)]/20 py-4 sm:grid-cols-[14rem_1fr_auto]"
                  >
                    <time dateTime={e.iso} className="vt-d text-2xl text-[var(--blue)]">
                      {d.courte}
                    </time>
                    <span className="col-start-1 row-start-2 text-lg font-semibold sm:col-start-auto sm:row-start-auto">
                      {e.type}
                    </span>
                    <span className="row-span-2 text-lg sm:row-span-1">{e.heure}</span>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Carte */}
          <section id="carte" className="vt-pane pane-ink">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">Carte</h2>
              <p className="vt-lbl">Prix en CHF</p>
            </div>
            <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {bar.carte.map((c) => (
                <div key={c.titre}>
                  <h3 className="vt-lbl mb-3 border-b-2 border-[var(--paper)]/30 pb-2 text-[var(--orange)]">{c.titre}</h3>
                  <ul>
                    {c.items.map((i) => (
                      <li key={i.nom} className="flex items-baseline gap-3 py-1.5">
                        <span>{i.nom}</span>
                        <span aria-hidden className="min-w-4 flex-1 border-b-2 border-dotted border-[var(--paper)]/30" />
                        <span className="font-bold tabular-nums">{i.prix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* La salle */}
          <section className="vt-grid">
            <div className="flex snap-x snap-mandatory gap-[var(--gap)] overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
              {[
                { src: "/flechettes.jpg", alt: "La borne de fléchettes électronique de La Viennoise" },
                { src: "/vitrail.jpg", alt: "Un vitrail aux tons verts et orangés accroché au mur en pierre" },
                { src: "/enseigne.jpg", alt: "L'enseigne de La Viennoise, café-bar : un micro, une guitare et des boules de pétanque dessinés" },
              ].map((p) => (
                <div key={p.src} className="vt-photo !min-h-0 aspect-[3/4] w-[78vw] shrink-0 snap-center md:w-auto">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 48rem) 33vw, 78vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="vt-pane pane-blue">
              <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">La salle</h2>
              <p className="mt-5 max-w-xl text-xl">
                Pierre apparente, vitraux, scène au fond. Une borne de fléchettes pour patienter entre
                deux morceaux, et une enseigne qui annonce la couleur : un micro, une guitare, des
                boules de pétanque.
              </p>
            </div>
          </section>

          {/* Club de pétanque */}
          <section className="vt-grid vt-two">
            <div className="vt-pane pane-sand flex items-center justify-center">
              <Image
                src="/petanque.jpg"
                alt="Logo de l'Amicale Pétanque de la Viennoise Bulle : un bouledogue qui tient une boule"
                width={700}
                height={684}
                sizes="(min-width: 48rem) 40vw, 80vw"
                className="h-auto w-full max-w-xs"
              />
            </div>
            <div className="vt-pane pane-ink">
              <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">Amicale Pétanque</h2>
              <p className="mt-5 max-w-xl text-xl">
                L&apos;Amicale Pétanque de la Viennoise se retrouve au bar.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="vt-pane pane-paper">
            <h2 className="vt-d text-[clamp(2rem,6vw,3.5rem)]">Contact</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <div>
                <dt className="vt-lbl mb-1">Adresse</dt>
                <dd className="text-lg">
                  {bar.nom}
                  <br />
                  {bar.adresse || bar.ville}
                  {maps && (
                    <>
                      <br />
                      <a className="vt-link font-bold" href={maps} target="_blank" rel="noopener noreferrer">
                        Itinéraire
                      </a>
                    </>
                  )}
                </dd>
              </div>
              {bar.horaires.length > 0 && (
                <div>
                  <dt className="vt-lbl mb-1">Horaires</dt>
                  {bar.horaires.map((h) => (
                    <dd key={h.jours} className="flex justify-between gap-4 text-lg sm:max-w-xs">
                      <span>{h.jours}</span>
                      <span className="font-semibold">{h.heures}</span>
                    </dd>
                  ))}
                </div>
              )}
              {(bar.telephone || bar.email) && (
                <div>
                  <dt className="vt-lbl mb-1">Nous joindre</dt>
                  {bar.telephone && (
                    <dd className="text-lg">
                      {bar.contactNom && <>{bar.contactNom}, gérant<br /></>}
                      <a className="vt-link font-bold" href={`tel:${tel}`}>{bar.telephone}</a>
                    </dd>
                  )}
                  {bar.email && (
                    <dd className="text-lg">
                      <a className="vt-link font-bold" href={`mailto:${bar.email}`}>{bar.email}</a>
                    </dd>
                  )}
                </div>
              )}
              {(bar.instagram || bar.facebook) && (
                <div>
                  <dt className="vt-lbl mb-1">Suivre</dt>
                  {bar.instagram && (
                    <dd className="text-lg">
                      <a className="vt-link font-bold" href={bar.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                    </dd>
                  )}
                  {bar.facebook && (
                    <dd className="text-lg">
                      <a className="vt-link font-bold" href={bar.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                    </dd>
                  )}
                </div>
              )}
            </dl>
          </section>

          <div className="vt-checker" aria-hidden />
        </main>

        <footer className="px-5 py-6 text-xs text-[var(--paper)]/70">
          L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.
        </footer>
      </div>
    </div>
  );
}
