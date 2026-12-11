"use client";

import { Fragment, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { sampleClients, sampleMaterials, sampleParts, sampleSchedule, waitingItems } from "./fixtures";
import { formatShort, monthColumns, positionOnRange, spansOf } from "./schedule";
import type { PortalAdminAccount, PortalBrand, PortalKeeper, PortalRole, PortalThemeName, PortalView } from "./types";

export type PortalCatalogProps = {
  brand: PortalBrand;
  admin: PortalAdminAccount;
  materialsFrom: string;
  keeper: PortalKeeper;
};

type PortalMode = "light" | "dark";

const views: PortalView[] = ["klienci", "start", "harmonogram"];

function readView(value: string | null): PortalView {
  return views.includes(value as PortalView) ? (value as PortalView) : "klienci";
}

function readMode(value: string | null): PortalMode {
  return value === "dark" ? "dark" : "light";
}

function readRole(value: string | null): PortalRole {
  return value === "klient" ? "klient" : "admin";
}

const themes: PortalThemeName[] = ["fivebees", "honey", "solver"];

function readTheme(value: string | null): PortalThemeName {
  return themes.includes(value as PortalThemeName) ? (value as PortalThemeName) : "fivebees";
}

export function PortalCatalog({ brand, admin, materialsFrom, keeper }: PortalCatalogProps) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const mode = readMode(params.get("mode"));
  const role = readRole(params.get("role"));
  const theme = readTheme(params.get("theme"));
  const requested = readView(params.get("view"));
  const view: PortalView = role === "klient" && requested === "klienci" ? "start" : requested;
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<"kafle" | "spis" | "zmiany">("kafle");
  const [sideMin, setSideMin] = useState(false);

  const go = (next: { view?: PortalView; role?: PortalRole; mode?: PortalMode; theme?: PortalThemeName }) => {
    const viewNext = next.view ?? view;
    const roleNext = next.role ?? role;
    const safeView = roleNext === "klient" && viewNext === "klienci" ? "start" : viewNext;
    const search = new URLSearchParams({
      view: safeView,
      role: roleNext,
      mode: next.mode ?? mode,
      theme: next.theme ?? theme,
    });
    setMenuOpen(false);
    router.replace(`${pathname}?${search.toString()}`);
  };

  const client = sampleClients[0];
  const filteredClients = sampleClients.filter((item) => item.name.toLocaleLowerCase("pl").includes(query.trim().toLocaleLowerCase("pl")));
  const groups = useMemo(() => {
    const order: string[] = [];
    for (const item of sampleMaterials) {
      if (!order.includes(item.group)) order.push(item.group);
    }
    return order;
  }, []);

  const accountName = role === "admin" ? admin.name : "osoba klienta";
  const accountRole = role === "admin" ? admin.roleLabel : client.name;
  const initials = role === "admin" ? admin.initials : "OK";

  return (
    <div className={`portal theme-${theme}`} data-mode={mode} data-theme={theme} data-ready="true">
      <header className="bar">
        <button
          className="sw"
          type="button"
          aria-pressed={mode === "light"}
          aria-label={mode === "light" ? "włącz tryb ciemny" : "włącz tryb jasny"}
          onClick={() => go({ mode: mode === "light" ? "dark" : "light" })}
        >
          <span />
        </button>
        <label>
          <span className="sr">motyw</span>
          <select
            className="in"
            style={{ height: 36, width: 132 }}
            value={theme}
            onChange={(event) => go({ theme: readTheme(event.target.value) })}
          >
            {themes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <button className="logo" type="button" onClick={() => go({ view: role === "admin" ? "klienci" : "start" })}>
          {brand.logo ?? (
            <>
              {brand.name}
              {brand.mark ? <small>{brand.mark}</small> : null}
            </>
          )}
        </button>
        <div className="end">
          {view === "start" ? (
            <label className="srch">
              <span className="sr">szukaj w materiałach</span>
              <input className="in" placeholder="szukaj w materiałach" style={{ height: 40, width: "min(260px, 30vw)", fontSize: 15 }} />
            </label>
          ) : null}
          <div className="av">
            <button className="acct" type="button" aria-expanded={menuOpen} aria-haspopup="menu" onClick={() => setMenuOpen((open) => !open)}>
              <span className="ai">
                <b>{accountName}</b>
                <span>{accountRole}</span>
              </span>
              <span className="ava">{initials}</span>
            </button>
            <div className={menuOpen ? "menu open" : "menu"} role="menu">
              <span className="lb">klienci</span>
              {role === "admin" ? (
                <button type="button" onClick={() => go({ view: "klienci" })}>
                  wszyscy klienci <span>{view === "klienci" ? "✓" : ""}</span>
                </button>
              ) : null}
              <button type="button" onClick={() => go({ view: "start" })}>
                {client.name} <span>{view !== "klienci" ? "✓" : ""}</span>
              </button>
              <hr />
              <span className="lb">katalog · podgląd roli</span>
              <button type="button" onClick={() => go({ role: "admin", view: "klienci" })}>
                {admin.menuLabel} <span>{role === "admin" ? "✓" : ""}</span>
              </button>
              <button type="button" onClick={() => go({ role: "klient", view: "start" })}>
                klient portalu <span>{role === "klient" ? "✓" : ""}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {view === "klienci" ? (
        <ClientList
          query={query}
          onQuery={setQuery}
          rows={filteredClients}
          onOpen={() => go({ view: "start" })}
        />
      ) : (
        <div className={sideMin ? "shell min" : "shell"}>
          <aside className="side">
            <button className="sidebtn" type="button" aria-label={sideMin ? "rozwiń panel" : "zwiń panel"} onClick={() => setSideMin((value) => !value)}>
              {sideMin ? "»" : "«"}
            </button>
            {role === "admin" ? (
              <button className="back" type="button" style={{ margin: "4px 12px 12px" }} onClick={() => go({ view: "klienci" })}>
                ← wszyscy klienci
              </button>
            ) : null}
            <nav className="nav" aria-label="materiały klienta">
              {!sideMin ? <span className="lb" style={{ paddingLeft: 24 }}>{client.name}</span> : null}
              <a href={`${pathname}?view=start&role=${role}&mode=${mode}&theme=${theme}`} aria-current={view === "start" ? "page" : undefined} onClick={(event) => { event.preventDefault(); go({ view: "start" }); }}>
                {sideMin ? "S" : "start"}
              </a>
              {groups.map((group) => (
                <div key={group}>
                  {!sideMin ? <span className="lb">{group}</span> : null}
                  {sampleMaterials.filter((item) => item.group === group).map((item) => (
                    <a
                      key={item.id}
                      href={`${pathname}?view=${item.id === "oferta" ? "harmonogram" : "start"}&role=${role}&mode=${mode}&theme=${theme}`}
                      aria-current={view === "harmonogram" && item.id === "oferta" ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        if (item.id === "oferta") go({ view: "harmonogram" });
                      }}
                    >
                      {sideMin ? item.title.slice(0, 1) : item.title}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </aside>
          <div className="main">
            <div className="pathrow">
              {view === "harmonogram" ? (
                <button className="back" type="button" onClick={() => go({ view: "start" })}>← start</button>
              ) : null}
              <nav className="crumbs" aria-label="ścieżka">
                {role === "admin" ? (
                  <>
                    <button type="button" className="lnk" onClick={() => go({ view: "klienci" })}>klienci</button>
                    <span className="sep">/</span>
                  </>
                ) : null}
                <button type="button" className="lnk" onClick={() => go({ view: "start" })}>{client.name}</button>
                {view === "harmonogram" ? (
                  <>
                    <span className="sep">/</span>
                    <span>oferta roczna</span>
                    <span className="sep">/</span>
                    <span aria-current="page">harmonogram</span>
                  </>
                ) : null}
              </nav>
            </div>
            {view === "start" ? (
              <Hub
                name={client.name}
                mark={client.mark}
                layout={layout}
                onLayout={setLayout}
                onOpenOffer={() => go({ view: "harmonogram" })}
                materialsFrom={materialsFrom}
                keeper={keeper}
              />
            ) : (
              <Schedule onBack={() => go({ view: "start" })} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ClientList({
  query,
  onQuery,
  rows,
  onOpen,
}: {
  query: string;
  onQuery: (value: string) => void;
  rows: typeof sampleClients;
  onOpen: () => void;
}) {
  return (
    <div className="wrap">
      <div className="head">
        <div>
          <h1 className="ac">klienci</h1>
          <p>Wybierz klienta, żeby wejść w jego portal. Klienci widzą tylko swój portal, bez tej listy.</p>
        </div>
        <button className="btn" type="button">
          + nowy klient
        </button>
      </div>
      <label className="fld" style={{ maxWidth: 420 }}>
        <span className="sr">szukaj klienta</span>
        <input className="in" placeholder="szukaj klienta" value={query} onChange={(event) => onQuery(event.target.value)} />
      </label>
      <div>
        <div className="crow ch">
          <span>klient</span>
          <span>materiały</span>
          <span>czeka na klienta</span>
          <span>ostatnia zmiana</span>
          <span>adres portalu</span>
          <span />
        </div>
        {rows.length === 0 ? <div className="empty">Brak klienta o tej nazwie.</div> : null}
        {rows.map((item) => (
          <button key={item.id} className="crow inv" type="button" onClick={onOpen} style={{ width: "100%", background: "transparent", textAlign: "left", cursor: "pointer" }}>
            <span className="cname">
              <span className="clogo"><b>{item.mark}</b></span>
              <span>
                <b>{item.name}</b>
                <span className="sm mu" style={{ display: "block" }}>opiekun: {item.keeper}</span>
              </span>
            </span>
            <span>{item.materials}</span>
            <span className="st">{item.waiting}</span>
            <span>{item.lastChange}</span>
            <span>{item.host}</span>
            <span className="arr">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Hub({
  name,
  mark,
  layout,
  onLayout,
  onOpenOffer,
  materialsFrom,
  keeper,
}: {
  name: string;
  mark: string;
  layout: "kafle" | "spis" | "zmiany";
  onLayout: (value: "kafle" | "spis" | "zmiany") => void;
  onOpenOffer: () => void;
  materialsFrom: string;
  keeper: PortalKeeper;
}) {
  return (
    <div className="wrap" style={{ maxWidth: "none" }}>
      <div className="hub">
        <div className="hubrow">
          <div className="hubk">
            <div className="hubt">
              <span className="clogo lg"><b>{mark}</b></span>
              <h1 className="ac">{name}</h1>
            </div>
            <div className="kpis" style={{ marginTop: 28 }}>
              <div className="kpi"><b>{sampleMaterials.length}</b><span>{materialsFrom}</span></div>
              <div className="kpi"><b className="ac">{waitingItems.length}</b><span>czeka na Waszą decyzję</span></div>
              <div className="kpi"><b>02.12</b><span>ostatnia zmiana</span></div>
            </div>
          </div>
          <aside className="owner">
            <span className="mark" aria-hidden="true">{keeper.initials}</span>
            <span className="who">
              <span className="sm mu">Wasza opiekunka</span>
              <b>{keeper.name}</b>
              <span className="ct sm mu">kontakt z rekordu klienta</span>
            </span>
          </aside>
        </div>
        <section>
          <h2 className="lb">czeka na Was</h2>
          <div className="todo">
            {waitingItems.map((item) => (
              <button key={item.id} className="inv" type="button" onClick={item.id === "oferta" ? onOpenOffer : undefined}>
                <span>
                  <b>{item.title}</b>
                  <span className="sm mu" style={{ display: "block" }}>{item.meta}</span>
                </span>
                <span className="arr">→</span>
              </button>
            ))}
          </div>
        </section>
        <section>
          <div className="head">
            <h2>materiały</h2>
            <div className="seg" role="group" aria-label="układ startu">
              {(["kafle", "spis", "zmiany"] as const).map((item) => (
                <button key={item} type="button" aria-pressed={layout === item} onClick={() => onLayout(item)}>{item}</button>
              ))}
            </div>
          </div>
          {layout === "kafle" ? (
            <div className="tiles">
              {sampleMaterials.map((item) => (
                <button key={item.id} className="tile inv" type="button" onClick={item.id === "oferta" ? onOpenOffer : undefined} style={{ textAlign: "left", background: "transparent", cursor: "pointer" }}>
                  <span className="top">
                    <span className="sm mu">{item.type}</span>
                    <span className={`st ${item.statusKind}`.trim()}>{item.status}</span>
                  </span>
                  <h3 className="ac">{item.title}</h3>
                  <p style={{ margin: 0 }}>{item.description}</p>
                  <span className="foot">
                    <span className="sm mu">{item.meta}</span>
                    <span className="arr">→</span>
                  </span>
                </button>
              ))}
            </div>
          ) : null}
          {layout === "spis" ? (
            <div>
              {groupsFrom(sampleMaterials).map((group) => (
                <section key={group}>
                  <h3 className="lb">{group}</h3>
                  {sampleMaterials.filter((item) => item.group === group).map((item) => (
                    <button key={item.id} className="row inv" type="button" onClick={item.id === "oferta" ? onOpenOffer : undefined} style={{ width: "100%", background: "transparent", textAlign: "left", cursor: "pointer" }}>
                      <span className="t ac">{item.title}</span>
                      <span className="d">{item.description}</span>
                      <span className={`st ${item.statusKind}`.trim()}>{item.status}</span>
                      <span className="m sm mu">{item.meta}</span>
                      <span className="arr">→</span>
                    </button>
                  ))}
                </section>
              ))}
            </div>
          ) : null}
          {layout === "zmiany" ? (
            <div className="feed">
              {sampleMaterials.map((item) => (
                <a key={item.id} href="#zmiana" onClick={(event) => event.preventDefault()}>
                  <span className="sm mu">{item.meta.split("·").pop()?.trim()}</span>
                  <span>
                    <b>{item.title}</b>
                    <span className="sm mu" style={{ display: "block" }}>{item.type}</span>
                  </span>
                  <span className="arr">→</span>
                </a>
              ))}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function groupsFrom(items: typeof sampleMaterials) {
  const order: string[] = [];
  for (const item of items) {
    if (!order.includes(item.group)) order.push(item.group);
  }
  return order;
}

function GanttRow({
  row,
  from,
  to,
  columns,
  months,
}: {
  row: (typeof sampleSchedule.rows)[number];
  from: string;
  to: string;
  columns: string;
  months: { label: string; days: number }[];
}) {
  return (
    <Fragment>
      <div className="gl">
        <b style={{ fontWeight: 500 }}>{row.title}</b>
        <span className="sm mu">{row.who}</span>
      </div>
      <div className="gr">
        <div className="grid" style={{ gridTemplateColumns: columns }}>
          {months.map((month) => <span key={`${row.title}-${month.label}`} />)}
        </div>
        {row.milestones?.map((day) => {
          const left = Math.min(positionOnRange(day, from, to), 97);
          return (
            <Fragment key={day}>
              <span className={row.withClient ? "ms cl" : "ms"} style={{ left: `${left}%` }} />
              <span className="gd" style={{ left: `calc(${left}% + 10px)` }}>{formatShort(day)}</span>
            </Fragment>
          );
        })}
        {spansOf(row).map((span) => {
          const left = positionOnRange(span.start, from, to);
          const width = Math.max(positionOnRange(span.end, from, to) - left, 0.9);
          return (
            <Fragment key={`${span.start}-${span.end}`}>
              <span
                className={`bar-g${row.withClient ? " cl" : ""}${row.ongoing ? " on" : ""}`}
                style={{ left: `${left}%`, width: `${width}%` }}
              >
                {row.ongoing ? <span className="gin">od {formatShort(span.start)}, rytm do końca okresu</span> : null}
              </span>
              {row.ongoing ? null : (
                <span className="gd" style={{ left: `calc(${left + width}% + 10px)` }}>
                  {formatShort(span.start)}-{formatShort(span.end)}
                </span>
              )}
            </Fragment>
          );
        })}
      </div>
    </Fragment>
  );
}

function Schedule({ onBack }: { onBack: () => void }) {
  const { from, to, rows } = sampleSchedule;
  const months = monthColumns(from, to);
  const columns = months.map((month) => `${month.days}fr`).join(" ");
  return (
    <div className="doc">
      <aside className="toc">
        <div className="toc-in">
          <p className="sm ac" style={{ padding: "0 24px 12px" }}>oferta · wersja z rekordu</p>
          <p style={{ padding: "0 24px 16px", fontWeight: 700, fontSize: 18 }}>oferta roczna</p>
          <ol>
            {sampleParts.map((part, index) => (
              <li key={part.id}>
                <a href={`#${part.id}`} aria-current={part.id === "harmonogram" ? "step" : undefined} onClick={(event) => event.preventDefault()}>
                  <span className="n">{String(index + 1).padStart(2, "0")}</span>
                  <span className="tt">{part.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </aside>
      <div className="read">
        <article className="art">
          <p className="sm ac" style={{ margin: 0 }}>dokument · część 04 z {String(sampleParts.length).padStart(2, "0")}</p>
          <h1 className="ac">harmonogram</h1>
          <p style={{ margin: 0 }}>Oś czasu z rekordu dokumentu. Akcent oznacza udział klienta.</p>
          <div className="toolbar">
            <div className="seg" role="group" aria-label="widok harmonogramu">
              <button type="button" aria-pressed="true">oś czasu</button>
              <button type="button" aria-pressed="false">lista</button>
            </div>
            <span className="sm mu">{formatShort(from)} – {formatShort(to)}</span>
          </div>
          <div className="legend">
            <span><i /> praca studia</span>
            <span><i style={{ background: "var(--accent)" }} /> z udziałem klienta</span>
            <span><i style={{ background: "color-mix(in srgb, var(--fg) 22%, var(--bg))" }} /> stałe działanie</span>
            <span><i className="lms" /> termin jednego dnia</span>
          </div>
          <div className="scroll">
            <div className="gantt" role="table" aria-label="harmonogram na osi czasu">
              <div className="gl"><span className="lb mu">zadanie</span></div>
              <div className="gr">
                <div className="mh" style={{ gridTemplateColumns: columns }}>
                  {months.map((month) => <span key={month.label}>{month.label}</span>)}
                </div>
              </div>
              {rows.map((row) => (
                <GanttRow key={row.title} row={row} from={from} to={to} columns={columns} months={months} />
              ))}
            </div>
          </div>
          <div className="pager">
            <button type="button" className="lnk" onClick={onBack}>
              <span className="go">← poprzedni</span>
              <span className="nm">zakres prac</span>
            </button>
            <span style={{ textAlign: "right" }}>
              <span className="go">następny →</span>
              <span className="nm" style={{ display: "block" }}>zespół</span>
            </span>
          </div>
        </article>
        <aside className="aside below">
          <div>
            <span className="lb mu">z dokumentu</span>
            <b style={{ fontSize: 26 }}>kwota w rekordzie</b>
            <span className="sm mu">netto, bez kwoty z makiety</span>
          </div>
          <div>
            <span className="lb mu">status</span>
            <span className="st">do akceptacji</span>
          </div>
          <div>
            <span className="lb mu">ważna do</span>
            <b>data z rekordu</b>
          </div>
          <div>
            <button className="btn p" type="button">akceptuję dokument →</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
