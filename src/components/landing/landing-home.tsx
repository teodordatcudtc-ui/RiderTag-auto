import Image from "next/image";
import Link from "next/link";
import {
  getHeroBackgroundSrc,
  isDefaultHeroStock,
  isRemoteImageSrc,
} from "@/lib/hero-image";

const fontCond = "var(--font-barlow-condensed), sans-serif";

const IMG_SPLIT =
  "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=1000";
const IMG_BAND =
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=75&w=2200";
const IMG_GALLERY = [
  "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1591637333184-19d6795180d5?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1526304760382-3591f96388a5?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1571008887538-b36bb8958d09?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600&h=450",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8402A]"
      style={{ fontFamily: fontCond }}
    >
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-[var(--rt-text)] sm:text-4xl"
      style={{ fontFamily: fontCond }}
    >
      {children}
    </h2>
  );
}

export function LandingHome() {
  const heroSrc = getHeroBackgroundSrc();
  const heroRemote = isRemoteImageSrc(heroSrc);
  const isCustomHero = !isDefaultHeroStock(heroSrc);

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative min-h-[min(92vh,900px)] overflow-hidden border-b border-[var(--rt-border)]">
        <Image
          src={heroSrc}
          alt=""
          fill
          priority
          unoptimized={heroRemote}
          className={
            isCustomHero
              ? "object-cover object-center opacity-[0.5]"
              : "object-cover object-center opacity-35"
          }
          sizes="100vw"
        />
        <div
          className={
            isCustomHero
              ? "absolute inset-0 bg-gradient-to-r from-[var(--rt-canvas)] via-[var(--rt-canvas)]/78 to-[var(--rt-canvas)]/30"
              : "absolute inset-0 bg-gradient-to-r from-[var(--rt-canvas)] via-[var(--rt-canvas)]/95 to-[var(--rt-canvas)]/40"
          }
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,64,42,0.18)_0%,transparent_68%)]" />

        <div className="relative z-10 mx-auto flex min-h-[min(92vh,900px)] max-w-6xl flex-col justify-center px-6 py-24 lg:py-28">
          <div className="max-w-xl">
            <div className="mb-4 h-0.5 w-14 bg-[#E8402A]" />
            <SectionLabel>În caz de accident</SectionLabel>
            <h1
              className="text-[clamp(2.75rem,7vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[0.02em] text-[var(--rt-text)]"
              style={{ fontFamily: fontCond }}
            >
              Unde precizia
              <br />
              întâlnește
              <br />
              <span className="text-[#E8402A]">urgența.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--rt-text-secondary)] sm:text-lg">
              RiderTag îți pune profilul medical, alergiile și contactul ICE la un
              scan distanță — pe cască, mereu la îndemână. Fără fluff: un instrument
              serios pentru oameni care merg serios pe două roți.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/inregistrare"
                className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#E8402A] px-8 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
                style={{ fontFamily: fontCond }}
              >
                Creează profil gratuit
              </Link>
              <Link
                href="/#cum-functioneaza"
                className="inline-flex min-h-[48px] items-center justify-center rounded border border-[var(--rt-border-strong)] px-8 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[var(--rt-text-secondary)] transition hover:border-[var(--rt-border-strong)] hover:text-[var(--rt-text)]"
                style={{ fontFamily: fontCond }}
              >
                Vezi cum funcționează
              </Link>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--rt-border)] pt-10">
              {[
                ["1 scan", "QR pe cască"],
                ["3 pași", "De la cont la sticker"],
                ["100%", "Sub controlul tău"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt
                    className="text-lg font-bold uppercase tracking-[0.06em] text-[var(--rt-text)]"
                    style={{ fontFamily: fontCond }}
                  >
                    {k}
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.1em] text-[var(--rt-text-faint)]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ——— Icon strip ——— */}
      <section className="border-b border-[var(--rt-border)] bg-[var(--rt-elevated)] py-16">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Înregistrare",
              d: "Cont + profil într-un flux scurt.",
              icon: IconUser,
            },
            {
              t: "Profil ICE",
              d: "Sânge, alergii, note, contact.",
              icon: IconClipboard,
            },
            {
              t: "Cod QR",
              d: "Link unic, descărcabil PNG.",
              icon: IconQr,
            },
            {
              t: "Sticker cască",
              d: "Layout print 100×50 mm.",
              icon: IconHelmet,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
            <div
              key={item.t}
              className="flex flex-col gap-4 rounded-lg border border-[var(--rt-border)] bg-[var(--rt-surface-inset)] p-6 transition hover:border-[var(--rt-border-strong)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded border border-[var(--rt-border)] bg-[var(--rt-surface-2)] text-[#E8402A]">
                <Icon />
              </div>
              <div>
                <h3
                  className="text-sm font-bold uppercase tracking-[0.1em] text-[var(--rt-text)]"
                  style={{ fontFamily: fontCond }}
                >
                  {item.t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--rt-text-muted)]">{item.d}</p>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      {/* ——— Cum funcționează ——— */}
      <section
        id="cum-functioneaza"
        className="scroll-mt-24 border-b border-[var(--rt-border)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionLabel>Pas cu pas</SectionLabel>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle>
              De la idee la
              <br />
              <span className="text-[#E8402A]">sticker pe cască</span>
            </SectionTitle>
            <p className="max-w-md text-sm leading-relaxed text-[var(--rt-text-muted)] lg:text-right">
              Structură clară: configurezi o dată, apoi la fiecare ieșire ești acoperit
              fără să mai deschizi aplicația.
            </p>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {[
              {
                n: "01",
                title: "Creezi contul",
                body: "Email și parolă. Profilul e legat de cont — îl poți actualiza oricând din panou.",
              },
              {
                n: "02",
                title: "Completezi urgența",
                body: "Grupă sânge, alergii, note medicale, număr ICE. Câmpurile sunt etichetate pentru claritate la scan.",
              },
              {
                n: "03",
                title: "Print & aplică",
                body: "Descarci QR-ul și pagina de sticker. Vinil UV recomandat; păstrează contrastul citibil.",
              },
            ].map((step) => (
              <article
                key={step.n}
                className="relative overflow-hidden rounded-lg border border-[var(--rt-border)] bg-[var(--rt-surface)] p-8"
              >
                <span
                  className="absolute right-6 top-6 text-5xl font-black leading-none text-[var(--rt-decoration)]"
                  style={{ fontFamily: fontCond }}
                  aria-hidden
                >
                  {step.n}
                </span>
                <h3
                  className="relative text-lg font-bold uppercase tracking-[0.08em] text-[var(--rt-text)]"
                  style={{ fontFamily: fontCond }}
                >
                  {step.title}
                </h3>
                <p className="relative mt-4 text-sm leading-relaxed text-[var(--rt-text-muted)]">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Split „De ce” ——— */}
      <section
        id="de-ce"
        className="scroll-mt-24 border-b border-[var(--rt-border)] bg-[var(--rt-canvas-2)] py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[var(--rt-border)] lg:aspect-square">
            <Image
              src={IMG_SPLIT}
              alt="Motociclist pe șosea"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--rt-canvas)]/80 via-transparent to-transparent" />
          </div>
          <div>
            <SectionLabel>Filozofie produs</SectionLabel>
            <SectionTitle>
              Pasiune pentru drum,
              <br />
              <span className="text-[#E8402A]">respect pentru urgență</span>
            </SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-[var(--rt-text-muted)]">
              RiderTag nu e „un produs cool”. E un instrument pentru momentul în care
              nu e timp de explicații — când cineva necunoscut trebuie să te ajute
              repede.
            </p>
            <ul className="mt-10 flex flex-col gap-4">
              {[
                "Design citibil: contrast mare, tipografie condensată pentru titluri.",
                "Pagina publică fără indexare în motoare de căutare (confidențialitate).",
                "Buton direct de apel pentru contactul ICE când există număr.",
                "Sticker dedicat, gândit pentru cască (format compact).",
              ].map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-[var(--rt-text-secondary)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E8402A]" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href="/inregistrare"
              className="mt-10 inline-flex items-center justify-center rounded bg-[#E8402A] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
              style={{ fontFamily: fontCond }}
            >
              Începe acum
            </Link>
          </div>
        </div>
      </section>

      {/* ——— Funcții / grid ——— */}
      <section id="functii" className="scroll-mt-24 border-b border-[var(--rt-border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>În profilul tău</SectionLabel>
              <SectionTitle>
                Tot ce contează
                <br />
                <span className="text-[var(--rt-text-faint)]">la primul ajutor</span>
              </SectionTitle>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Toate", "Medical", "Contact", "Vehicul"].map((tab, i) => (
                <span
                  key={tab}
                  className={`rounded border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
                    i === 0
                      ? "border-[#E8402A] bg-[#E8402A]/15 text-[#E8402A]"
                      : "border-[var(--rt-border)] text-[var(--rt-text-faint)]"
                  }`}
                  style={{ fontFamily: fontCond }}
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Grupă sânge",
                meta: "Vizibil imediat",
                desc: "Etichetă clară pentru personal medical sau colegi de drum.",
              },
              {
                title: "Alergii",
                meta: "Contraindicații",
                desc: "Medicamente sau substanțe de evitat în urgență.",
              },
              {
                title: "Contact ICE",
                meta: "Apel rapid",
                desc: "Nume + telefon, cu link tel: pe pagina publică.",
              },
              {
                title: "Motocicleta ta",
                meta: "Model / an",
                desc: "Context util pentru identificare sau asistență rutieră.",
              },
              {
                title: "Note medicale",
                meta: "Opțional",
                desc: "Boală cronică, implanturi — ce vrei tu să fie vizibil.",
              },
              {
                title: "Link & QR unic",
                meta: "Secret prin design",
                desc: "URL greu de ghicit; partajezi doar prin print fizic.",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-lg border border-[var(--rt-border)] bg-[var(--rt-surface)] p-6 transition hover:border-[var(--rt-border-strong)]"
              >
                <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.08em] text-[var(--rt-text-faint)]">
                  <span className="rounded border border-[var(--rt-border)] bg-[var(--rt-input-bg)] px-2 py-1.5 text-[var(--rt-text-muted)]">
                    {card.meta}
                  </span>
                </div>
                <h3
                  className="mt-5 text-base font-bold uppercase tracking-[0.06em] text-[var(--rt-text)]"
                  style={{ fontFamily: fontCond }}
                >
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--rt-text-muted)]">
                  {card.desc}
                </p>
                <span
                  className="mt-6 inline-flex w-fit border-b border-[#E8402A] pb-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#E8402A]"
                  style={{ fontFamily: fontCond }}
                >
                  Inclus în profil
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Bandă urgență ——— */}
      <section className="relative min-h-[340px] overflow-hidden border-b border-[var(--rt-border)]">
        <Image
          src={IMG_BAND}
          alt=""
          fill
          className="object-cover object-[center_40%] opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--rt-band-scrim)]" aria-hidden />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
          <SectionLabel>Timp real</SectionLabel>
          <p
            className="text-3xl font-black uppercase leading-tight tracking-[0.02em] text-[var(--rt-text)] sm:text-4xl"
            style={{ fontFamily: fontCond }}
          >
            În urgență nu ai timp
            <br />
            <span className="text-[#E8402A]">de povești.</span>
          </p>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--rt-text-muted)]">
            Un QR bine plasat pe cască poate reduce secundele până la primul apel
            util. RiderTag e gândit pentru lizibilitate, contrast și pași puți pentru
            cel care scanează sub stres.
          </p>
          <div className="mt-12 grid w-full max-w-lg grid-cols-4 gap-3 sm:gap-4">
            {["Zile", "Ore", "Min", "Sec"].map((label, i) => (
              <div
                key={label}
                className="rounded border border-[var(--rt-border)] bg-[var(--rt-surface-inset)]/90 px-2 py-4 backdrop-blur sm:py-5"
              >
                <div
                  className="text-2xl font-black tabular-nums text-[var(--rt-text)] sm:text-3xl"
                  style={{ fontFamily: fontCond }}
                >
                  {["∞", "∞", "∞", "∞"][i]}
                </div>
                <div
                  className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--rt-text-faint)]"
                  style={{ fontFamily: fontCond }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-[var(--rt-text-faint)]">
            metaforă: timpul tău pe șosea merită acoperire continuă
          </p>
        </div>
      </section>

      {/* ——— Galerie strip ——— */}
      <section className="border-b border-[var(--rt-border)] bg-[var(--rt-canvas-2)] py-12">
        <div className="mx-auto max-w-6xl px-6">
          <SectionLabel>Comunitate</SectionLabel>
          <p
            className="mb-8 max-w-xl text-sm text-[var(--rt-text-muted)]"
            style={{ fontFamily: fontCond }}
          >
            RIDER TO RIDER — același spirit ca la ieșirile de week-end, aplicat la
            siguranță.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
            {IMG_GALLERY.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-md border border-[var(--rt-border)]"
              >
                <Image
                  src={src}
                  alt={`Motocicliști — ${i + 1}`}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(min-width: 640px) 20vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section id="intrebari" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <SectionLabel>Întrebări frecvente</SectionLabel>
          <SectionTitle>Ce trebuie să știi</SectionTitle>
          <div className="mt-12 flex flex-col gap-3">
            {[
              {
                q: "Cine poate vedea profilul meu?",
                a: "Doar persoanele care au linkul sau scanează QR-ul. Pagina nu e indexată în mod implicit de motoare de căutare.",
              },
              {
                q: "E înlocuitor pentru 112?",
                a: "Nu. RiderTag ajută la informare rapidă; serviciile de urgență rămân prioritatea.",
              },
              {
                q: "Pot actualiza datele?",
                a: "Da, din panoul de utilizator după autentificare. QR-ul rămâne același.",
              },
              {
                q: "Ce dimensiuni are stickerul?",
                a: "În panou găsești un layout recomandat 100×50 mm, optim pentru cască.",
              },
              {
                q: "Datele sunt stocate sigur?",
                a: "Folosește o parolă puternică și un mediu de hosting de încredere (ex. Supabase). Nu partaja linkul public în afara stickerului.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-[var(--rt-border)] bg-[var(--rt-surface)] px-5 py-4 open:border-[var(--rt-border-strong)]"
              >
                <summary className="cursor-pointer list-none font-bold text-[var(--rt-text)] [&::-webkit-details-marker]:hidden">
                  <span
                    className="flex items-center justify-between gap-4 text-sm uppercase tracking-[0.06em]"
                    style={{ fontFamily: fontCond }}
                  >
                    {item.q}
                    <span className="text-[#E8402A] transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 border-t border-[var(--rt-border)] pt-4 text-sm leading-relaxed text-[var(--rt-text-muted)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CTA final ——— */}
      <section className="border-t border-[var(--rt-border)] bg-[var(--rt-canvas-2)] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-[var(--rt-border)] lg:order-2">
            <Image
              src={heroSrc}
              alt=""
              fill
              unoptimized={heroRemote}
              className="object-cover object-[70%_center]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--rt-canvas)]/60 to-transparent" />
          </div>
          <div className="lg:order-1">
            <SectionLabel>Gata de drum</SectionLabel>
            <h2
              className="text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-[var(--rt-text)] sm:text-4xl"
              style={{ fontFamily: fontCond }}
            >
              Configurează o dată.
              <br />
              <span className="text-[#E8402A]">Călătorește liniștit.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--rt-text-muted)]">
              Nu îți trebuie abonament complicat: cont, profil, QR, print. Dacă ai deja
              cont, intră direct în panou.
            </p>
            <div className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <Link
                href="/inregistrare"
                className="inline-flex flex-1 items-center justify-center rounded bg-[#E8402A] py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
                style={{ fontFamily: fontCond }}
              >
                Creează cont
              </Link>
              <Link
                href="/autentificare"
                className="inline-flex flex-1 items-center justify-center rounded border border-[var(--rt-border-strong)] py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-[var(--rt-text-secondary)] transition hover:border-[var(--rt-border-strong)] hover:text-[var(--rt-text)]"
                style={{ fontFamily: fontCond }}
              >
                Autentificare
              </Link>
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.12em] text-[var(--rt-text-faint)]">
              Nu vindem spam — doar profilul tău de urgență.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function IconUser() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
  );
}

function IconQr() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth={1.5} />
      <rect x="14" y="3" width="7" height="7" rx="1" strokeWidth={1.5} />
      <rect x="3" y="14" width="7" height="7" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 14h3v3h-3v-3zm4 0h3m-7 4h7m-7 4h3v3h-3v-3zm7 0h3" />
    </svg>
  );
}

function IconHelmet() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );
}
