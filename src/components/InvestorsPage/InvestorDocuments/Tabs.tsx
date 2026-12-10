"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Tabs.module.css";
import {
  tabs,
  panels,
  DEFAULT_TAB,
  FILE_TYPE,
  EMPTY_TEXT,
  type InvestorDoc,
  type InvestorFolder,
  type InvestorTab,
} from "./investorData";

gsap.registerPlugin(useGSAP);

/* =========================================================
   Types
   ========================================================= */

type FolderNode = InvestorTab | InvestorFolder;

interface PathEntry {
  node: InvestorFolder;
  index: number;
}

interface SearchDoc extends InvestorDoc {
  trail: string[];
}

type HistoryMode = "push" | "replace";

/* =========================================================
   Helpers
   ========================================================= */

/* Folder (ya tab) ke andar kul kitne documents hain — nested bhi */
function countDocs(node: FolderNode | undefined): number {
  if (!node) return 0;
  const own = node.files.length;
  const nested = node.folders.reduce((sum, sub) => sum + countDocs(sub), 0);
  return own + nested;
}

/* [0, 1] -> panel.folders[0].folders[1]  (galat index pe ruk jata hai) */
function resolvePath(panel: InvestorTab | undefined, indices: number[]): PathEntry[] {
  const out: PathEntry[] = [];
  let list: InvestorFolder[] = panel ? panel.folders : [];
  for (const index of indices) {
    const node = list[index];
    if (!node) break;
    out.push({ node, index });
    list = node.folders;
  }
  return out;
}

/* Search ke liye: tab ki saari files ek list mein, folder trail ke saath */
function flattenDocs(node: FolderNode, trail: string[] = []): SearchDoc[] {
  const result: SearchDoc[] = node.files.map((file) => ({ ...file, trail }));
  node.folders.forEach((sub) => {
    result.push(...flattenDocs(sub, [...trail, sub.title]));
  });
  return result;
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/* ---------- URL sync: ?tab=stock-exchange-disclosures&path=0.1 ---------- */
function readUrl(): { tab: string | null; path: number[] } {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  const path = (params.get("path") || "")
    .split(".")
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n >= 0);
  return { tab: tab && panels[tab] ? tab : null, path };
}

function writeUrl(tab: string, path: number[], mode: HistoryMode): void {
  const url = new URL(window.location.href);
  url.searchParams.set("tab", tab);
  if (path.length) url.searchParams.set("path", path.join("."));
  else url.searchParams.delete("path");

  if (mode === "push") window.history.pushState(null, "", url.toString());
  else window.history.replaceState(null, "", url.toString());
}

/* =========================================================
   Icons
   ========================================================= */

function ArrowIcon() {
  return (
    <svg className={styles.arrow} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 11L11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.38a1.5 1.5 0 0 1 1.06.44L11.5 8h8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className={styles.searchIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* =========================================================
   Rows
   ========================================================= */

interface DocRowProps {
  item: InvestorDoc;
  trail?: string[];
}

/* Ek PDF row */
function DocRow({ item, trail }: DocRowProps) {
  const content = (
    <>
      <span className={styles.badge} aria-hidden="true">
        {item.fileType || FILE_TYPE}
      </span>
      <span className={styles.rowText}>
        <span className={styles.rowTitle}>{item.title}</span>
        <span className={styles.rowMeta}>
          {trail && trail.length ? trail.join(" › ") + " · " : ""}
          {item.meta}
        </span>
        {item.href && <span className={styles.srOnly}> (opens in a new tab)</span>}
      </span>
      {item.href && (
        <span className={styles.rowAction} aria-hidden="true">
          View <ArrowIcon />
        </span>
      )}
    </>
  );

  return (
    <li className={styles.rowItem}>
      {item.href ? (
        <a className={styles.row} href={item.href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <div className={styles.row}>{content}</div>
      )}
    </li>
  );
}

interface FolderRowProps {
  sub: InvestorFolder;
  onOpen: () => void;
}

/* Sub-folder row (click -> us folder ke andar jao) */
function FolderRow({ sub, onOpen }: FolderRowProps) {
  const count = countDocs(sub);
  return (
    <li className={styles.rowItem}>
      <button type="button" className={`${styles.row} ${styles.folderRow}`} onClick={onOpen}>
        <span className={`${styles.badge} ${styles.badgeFolder}`} aria-hidden="true">
          <FolderIcon />
        </span>
        <span className={styles.rowText}>
          <span className={styles.rowTitle}>{sub.title}</span>
          <span className={styles.rowMeta}>
            {count > 0 ? plural(count, "document") : "No documents yet"}
          </span>
        </span>
        <span className={styles.rowAction} aria-hidden="true">
          Open <ChevronIcon />
        </span>
      </button>
    </li>
  );
}

/* =========================================================
   Main component
   ========================================================= */

export default function InvestorDocuments() {
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusHeadingNext = useRef(false);

  const [activeTab, setActiveTab] = useState<string>(DEFAULT_TAB);
  const [pathByTab, setPathByTab] = useState<Record<string, number[]>>({});
  const [openState, setOpenState] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  /* layout: "tabs" wale tab mein kaunsa sub-tab (jaise FY) selected hai */
  const [subTabByTab, setSubTabByTab] = useState<Record<string, number>>({});

  /* URL se state lo (pehli baar + browser back/forward pe) */
  useEffect(() => {
    function apply() {
      const fromUrl = readUrl();
      const tab = fromUrl.tab || DEFAULT_TAB;
      setActiveTab(tab);
      setPathByTab((prev) => ({ ...prev, [tab]: fromUrl.path }));
      setQuery("");
    }
    apply();
    window.addEventListener("popstate", apply);
    return () => window.removeEventListener("popstate", apply);
  }, []);

  const panel: InvestorTab | undefined = panels[activeTab];
  const entries = resolvePath(panel, pathByTab[activeTab] || []);
  const path = entries.map((e) => e.index);
  const pathSig = path.join(".");
  const current: FolderNode | undefined = entries.length ? entries[entries.length - 1].node : panel;
  const visibleFolders: InvestorFolder[] = current ? current.folders : [];
  const visibleFiles: InvestorDoc[] = current ? current.files : [];

  const tabCounts = useMemo<Record<string, number>>(
    () => Object.fromEntries(tabs.map((t) => [t.id, countDocs(panels[t.id])])),
    []
  );

  /* ---------- Search (poore tab mein) ---------- */
  const q = query.trim().toLowerCase();
  const results = useMemo<SearchDoc[]>(() => {
    if (!q || !panel) return [];
    const words = q.split(/\s+/);
    return flattenDocs(panel).filter((d) => {
      const haystack = `${d.title} ${d.trail.join(" ")} ${d.meta}`.toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [panel, q]);

  /* ---------- Navigation ---------- */
  function goTo(tab: string, nextPath: number[], mode: HistoryMode) {
    setActiveTab(tab);
    setPathByTab((prev) => ({ ...prev, [tab]: nextPath }));
    writeUrl(tab, nextPath, mode);
  }

  function selectTab(tabId: string) {
    if (tabId === activeTab) return;
    setQuery("");
    goTo(tabId, pathByTab[tabId] || [], "replace");
  }

  function openPath(nextPath: number[]) {
    focusHeadingNext.current = true;
    setQuery("");
    /* layout "tabs": pehla level (jaise FY) ek sub-tab hai, page nahi.
       Isliye wahan wapas aane par root pe jao aur wahi sub-tab select karo. */
    if (panel && panel.layout === "tabs" && nextPath.length === 1) {
      setSubTabByTab((prev) => ({ ...prev, [activeTab]: nextPath[0] }));
      goTo(activeTab, [], "push");
      return;
    }
    goTo(activeTab, nextPath, "push");
  }

  /* Folder badalne ke baad keyboard focus heading pe (focus khota nahi) */
  useEffect(() => {
    if (!focusHeadingNext.current) return;
    focusHeadingNext.current = false;
    headingRef.current?.focus();
  }, [activeTab, pathSig]);

  /* ---------- Accordion ---------- */
  function groupKey(folderId: string): string {
    return `${activeTab}/${pathSig}/${folderId}`;
  }

  /* Default: 2 ya kam folders -> sab khule; zyada -> sirf pehla khula */
  function isGroupOpen(folderId: string, index: number): boolean {
    const key = groupKey(folderId);
    if (key in openState) return openState[key];
    return visibleFolders.length <= 2 || index === 0;
  }

  function toggleGroup(folderId: string, index: number) {
    const key = groupKey(folderId);
    const next = !isGroupOpen(folderId, index);
    setOpenState((prev) => ({ ...prev, [key]: next }));
  }

  const allOpen = visibleFolders.every((f, i) => isGroupOpen(f.id, i));

  function toggleAll() {
    setOpenState((prev) => {
      const next = { ...prev };
      visibleFolders.forEach((f) => {
        next[groupKey(f.id)] = !allOpen;
      });
      return next;
    });
  }

  /* ---------- Tabs keyboard (vertical list) ---------- */
  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectTab(tabs[next].id);
    document.getElementById("tab-" + tabs[next].id)?.focus();
  }

  /* ---------- Panel animation (tab / folder badalne pe) ---------- */
  useGSAP(
    () => {
      const el = panelRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fades = el.querySelectorAll('[data-anim="fade"]');
        if (fades.length) {
          gsap.fromTo(
            fades,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.04,
              ease: "power3.out",
              clearProps: "opacity,transform",
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: panelRef, dependencies: [activeTab, pathSig], revertOnUpdate: true }
  );

  /* ---------- Sub-tabs (layout: "tabs", jaise financial years) ---------- */
  const useSubTabs = Boolean(panel && panel.layout === "tabs" && entries.length === 0 && visibleFolders.length > 0);
  const activeSub = Math.min(subTabByTab[activeTab] ?? 0, Math.max(visibleFolders.length - 1, 0));
  const activeSubFolder: InvestorFolder | undefined = useSubTabs ? visibleFolders[activeSub] : undefined;

  function selectSub(index: number) {
    setSubTabByTab((prev) => ({ ...prev, [activeTab]: index }));
  }

  function onSubTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const total = visibleFolders.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % total;
    if (e.key === "ArrowLeft") next = (index - 1 + total) % total;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = total - 1;
    if (next === null) return;
    e.preventDefault();
    selectSub(next);
    document.getElementById(`sub-tab-${activeTab}-${next}`)?.focus();
  }

  const parentEntry = entries.length > 1 ? entries[entries.length - 2].node : null;
  const totalInTab = tabCounts[activeTab] || 0;
  const activeLabel = panel ? panel.label : "";

  return (
    <section className={styles.section} id="investor-documents" aria-labelledby="investor-documents-title">
      <div className={styles.inner}>
        <h2 id="investor-documents-title" className={styles.srOnly}>
          Investor documents
        </h2>

        <div className={styles.layout}>
          {/* ================= Sidebar: categories ================= */}
          <aside className={styles.sidebar}>
            {/* Mobile / tablet: dropdown */}
            <div className={styles.selectWrap}>
              <label htmlFor="investor-category" className={styles.selectLabel}>
                Document category
              </label>
              <select
                id="investor-category"
                className={styles.select}
                value={activeTab}
                onChange={(e) => selectTab(e.target.value)}
              >
                {tabs.map((tab) => (
                  <option key={tab.id} value={tab.id}>
                    {tab.label} ({tabCounts[tab.id]})
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop: vertical tab list */}
            <p className={styles.sidebarLabel} aria-hidden="true">
              Categories
            </p>
            <div
              className={styles.tabs}
              role="tablist"
              aria-orientation="vertical"
              aria-label="Investor document categories"
            >
              {tabs.map((tab, index) => {
                const isActive = tab.id === activeTab;
                const count = tabCounts[tab.id];
                return (
                  <button
                    key={tab.id}
                    id={"tab-" + tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="investor-documents-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                    onClick={() => selectTab(tab.id)}
                    onKeyDown={(e) => onTabKeyDown(e, index)}
                  >
                    <span className={styles.tabLabel}>{tab.label}</span>
                    <span className={`${styles.tabCount} ${count === 0 ? styles.tabCountEmpty : ""}`}>
                      {count}
                      <span className={styles.srOnly}> documents</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ================= Content panel ================= */}
          <div
            ref={panelRef}
            id="investor-documents-panel"
            role="tabpanel"
            aria-labelledby={"tab-" + activeTab}
            className={styles.panel}
          >
            {!panel || !current ? (
              <p className={styles.emptyState}>{EMPTY_TEXT}</p>
            ) : (
              <div key={`${activeTab}::${pathSig}`}>
                {/* ---------- Breadcrumb + back ---------- */}
                {entries.length > 0 && (
                  <div className={styles.navRow} data-anim="fade">
                    <button type="button" className={styles.backBtn} onClick={() => openPath(path.slice(0, -1))}>
                      <span aria-hidden="true">←</span> Back
                      <span className={styles.srOnly}> to {parentEntry ? parentEntry.title : activeLabel}</span>
                    </button>

                    <nav aria-label="Folder path">
                      <ol className={styles.crumbs}>
                        <li className={styles.crumb}>
                          <button type="button" className={styles.crumbBtn} onClick={() => openPath([])}>
                            {activeLabel}
                          </button>
                        </li>
                        {entries.map((entry, idx) => {
                          const isLast = idx === entries.length - 1;
                          return (
                            <li key={`${entry.node.id}-${idx}`} className={styles.crumb}>
                              <span className={styles.crumbSep} aria-hidden="true">
                                /
                              </span>
                              {isLast ? (
                                <span className={styles.crumbCurrent} aria-current="location">
                                  {entry.node.title}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  className={styles.crumbBtn}
                                  onClick={() => openPath(path.slice(0, idx + 1))}
                                >
                                  {entry.node.title}
                                </button>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </nav>
                  </div>
                )}

                {/* ---------- Heading ---------- */}
                <div className={styles.head} data-anim="fade">
                  <h3 ref={headingRef} tabIndex={-1} className={styles.title}>
                    {current.title}
                  </h3>
                  {(current.subtitle || (entries.length === 0 && panel.subtitle)) && (
                    <p className={styles.subtitle}>{current.subtitle || panel.subtitle}</p>
                  )}
                </div>

                {/* ---------- Toolbar: search + expand all ---------- */}
                {totalInTab > 0 && (
                  <div className={styles.toolbar} data-anim="fade">
                    <div className={styles.searchBox}>
                      <label htmlFor="investor-doc-search" className={styles.srOnly}>
                        Search in {activeLabel}
                      </label>
                      <SearchIcon />
                      <input
                        id="investor-doc-search"
                        type="search"
                        className={styles.searchInput}
                        placeholder={"Search in " + activeLabel}
                        value={query}
                        autoComplete="off"
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      {query && (
                        <button type="button" className={styles.clearBtn} onClick={() => setQuery("")}>
                          <span aria-hidden="true">×</span>
                          <span className={styles.srOnly}>Clear search</span>
                        </button>
                      )}
                    </div>

                    {!q && !useSubTabs && visibleFolders.length > 1 && (
                      <button type="button" className={styles.toggleAll} onClick={toggleAll}>
                        {allOpen ? "Collapse all" : "Expand all"}
                      </button>
                    )}
                  </div>
                )}

                {/* ---------- Search results ---------- */}
                {q ? (
                  <div className={styles.results}>
                    <p className={styles.resultsCount} role="status">
                      {results.length
                        ? `${plural(results.length, "result")} for “${query.trim()}”`
                        : `No documents match “${query.trim()}”.`}
                    </p>
                    {results.length > 0 && (
                      <div className={styles.card}>
                        <ul className={`${styles.rows} ${styles.rowsFlat}`}>
                          {results.map((item) => (
                            <DocRow key={item.id} item={item} trail={item.trail} />
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {panel.notice && entries.length === 0 && (
                      <p className={styles.notice} data-anim="fade">
                        {panel.notice}
                      </p>
                    )}

                    {/* Seedhi files (current level pe) */}
                    {visibleFiles.length > 0 && (
                      <div className={`${styles.card} ${styles.groups}`} data-anim="fade">
                        <div className={styles.cardHead}>
                          <span className={styles.groupTitle}>
                            {visibleFolders.length > 0 ? "Documents" : "All documents"}
                          </span>
                          <span className={styles.count}>{plural(visibleFiles.length, "document")}</span>
                        </div>
                        <ul className={`${styles.rows} ${styles.rowsFlat}`}>
                          {visibleFiles.map((item) => (
                            <DocRow key={item.id} item={item} />
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Sub-tabs (jaise FY 2026-27 | FY 2025-26 | ...) */}
                    {useSubTabs && activeSubFolder && (
                      <div className={styles.subTabsWrap} data-anim="fade">
                        <div
                          className={styles.subTabs}
                          role="tablist"
                          aria-label={`${activeLabel} by period`}
                        >
                          {visibleFolders.map((folder, index) => {
                            const isActive = index === activeSub;
                            return (
                              <button
                                key={`${folder.id}-${index}`}
                                id={`sub-tab-${activeTab}-${index}`}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-controls={`sub-panel-${activeTab}`}
                                tabIndex={isActive ? 0 : -1}
                                className={`${styles.subTab} ${isActive ? styles.subTabActive : ""}`}
                                onClick={() => selectSub(index)}
                                onKeyDown={(e) => onSubTabKeyDown(e, index)}
                              >
                                {folder.title}
                                <span className={styles.subTabCount}>{countDocs(folder)}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div
                          id={`sub-panel-${activeTab}`}
                          role="tabpanel"
                          aria-labelledby={`sub-tab-${activeTab}-${activeSub}`}
                          className={styles.card}
                        >
                          <div className={styles.cardHead}>
                            <span className={styles.groupTitle}>{activeSubFolder.title}</span>
                            <span className={styles.count}>{plural(countDocs(activeSubFolder), "document")}</span>
                          </div>
                          {activeSubFolder.files.length === 0 && activeSubFolder.folders.length === 0 ? (
                            <p className={`${styles.groupEmpty} ${styles.groupEmptyFlat}`}>
                              No documents published yet.
                            </p>
                          ) : (
                            <ul className={`${styles.rows} ${styles.rowsFlat}`}>
                              {activeSubFolder.folders.map((sub, subIdx) => (
                                <FolderRow
                                  key={`${sub.id}-${subIdx}`}
                                  sub={sub}
                                  onOpen={() => openPath([activeSub, subIdx])}
                                />
                              ))}
                              {activeSubFolder.files.map((item) => (
                                <DocRow key={item.id} item={item} />
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Folders (accordion) */}
                    {!useSubTabs && visibleFolders.length > 0 && (
                      <div className={styles.groups}>
                        {visibleFolders.map((folder, folderIdx) => {
                          const isOpen = isGroupOpen(folder.id, folderIdx);
                          const bodyId = `group-${activeTab}-${pathSig || "root"}-${folder.id}`;
                          const total = countDocs(folder);

                          return (
                            <div key={`${folder.id}-${folderIdx}`} className={styles.card} data-anim="fade">
                              <button
                                type="button"
                                className={styles.groupHead}
                                aria-expanded={isOpen}
                                aria-controls={bodyId}
                                onClick={() => toggleGroup(folder.id, folderIdx)}
                              >
                                <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`} aria-hidden="true" />
                                <span className={styles.groupTitle}>{folder.title}</span>
                                <span className={styles.count}>
                                  {plural(total, "document")}
                                  {folder.folders.length > 0 ? ` · ${plural(folder.folders.length, "folder")}` : ""}
                                </span>
                              </button>

                              <div
                                id={bodyId}
                                className={`${styles.body} ${isOpen ? styles.bodyOpen : ""}`}
                                ref={(el) => {
                                  /* Band folder ke links keyboard se focus na hon
                                     (React 18 aur 19 dono mein chalta hai) */
                                  if (!el) return;
                                  if (isOpen) el.removeAttribute("inert");
                                  else el.setAttribute("inert", "");
                                }}
                              >
                                <div className={styles.bodyInner}>
                                  {folder.folders.length === 0 && folder.files.length === 0 ? (
                                    <p className={styles.groupEmpty}>No documents published yet.</p>
                                  ) : (
                                    <ul className={styles.rows}>
                                      {folder.folders.map((sub, subIdx) => (
                                        <FolderRow
                                          key={`${sub.id}-${subIdx}`}
                                          sub={sub}
                                          onOpen={() => openPath([...path, folderIdx, subIdx])}
                                        />
                                      ))}
                                      {folder.files.map((item) => (
                                        <DocRow key={item.id} item={item} />
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {visibleFiles.length === 0 && visibleFolders.length === 0 && (
                      <p className={styles.emptyState} data-anim="fade">
                        {EMPTY_TEXT}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
