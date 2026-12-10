/* =========================================================
   Investor Documents — types + data helpers
   Har tab file inhi helpers se data banati hai, taaki
   id / href / meta / sorting har jagah ek jaisa rahe.
   ========================================================= */

/* public/files/investor/  ->  har tab ka apna sub-folder (financial-information, shp, ...) */
export const BASE_PATH = "/files/investor";
export const FILE_TYPE = "PDF";

/* ---------- Types ---------- */
export interface InvestorDoc {
  id: string;
  title: string;
  /** "YYYY-MM-DD" — sorting ke liye */
  date: string | null;
  meta: string;
  fileType: string;
  href: string;
}

export interface InvestorFolder {
  id: string;
  title: string;
  subtitle: string;
  files: InvestorDoc[];
  folders: InvestorFolder[];
}

/** "accordion" = folders khulne/band hone wale box (default)
 *  "tabs"      = har folder ek tab (jaise financial year tabs) */
export type TabLayout = "accordion" | "tabs";

export interface InvestorTab {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  notice: string;
  layout: TabLayout;
  files: InvestorDoc[];
  folders: InvestorFolder[];
}

export interface DocOptions {
  /** server folder path, e.g. "SHP" ya "STOCK EXCHANGE INFOMATION/FY 2026-27/..." */
  dir?: string;
  /** server par file ka naam (default: `${title}.pdf`) */
  file?: string;
  /** "YYYY-MM-DD" */
  date?: string | null;
  /** meta text override (default: "29 Oct 2026 · PDF") */
  meta?: string;
  /** poora link override (bahar ka link ho to) */
  href?: string;
}

export interface FolderOptions {
  id?: string;
  subtitle?: string;
  files?: InvestorDoc[];
  folders?: InvestorFolder[];
}

export interface TabOptions {
  id: string;
  label: string;
  title?: string;
  subtitle?: string;
  notice?: string;
  layout?: TabLayout;
  files?: InvestorDoc[];
  folders?: InvestorFolder[];
}

/* ---------- Utils ---------- */

/* "OUTCOME OF THE BOARD MEETING 29.10.2026" -> "outcome-of-the-board-meeting-29-10-2026" */
export function slugify(value: string): string {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* Har folder / file name ko alag se encode karta hai (#, ?, & sab safe) */
export function pdfHref(dir: string, fileName: string): string {
  const parts = [...(dir ? dir.split("/") : []), fileName].filter(Boolean);
  return BASE_PATH + "/" + parts.map(encodeURIComponent).join("/");
}

/* Intl ki jagah fixed months: server aur browser dono pe bilkul same output
   (Intl kahin "Sep" deta hai kahin "Sept" -> hydration mismatch) */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* "2026-10-29" -> "29 Oct 2026" */
export function formatDate(iso: string | null | undefined): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!match) return "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${match[3]} ${month} ${match[1]}` : "";
}

/* ---------- Builders ---------- */

/** Ek PDF document */
export function doc(title: string, opts: DocOptions = {}): InvestorDoc {
  const { dir = "", file = title + ".pdf", date = null, meta, href } = opts;
  const finalHref = href || pdfHref(dir, file);
  return {
    /* Har file ka path alag hota hai, isliye id bhi hamesha unique
       ("March 2022.pdf" vs "March-2022.pdf" bhi alag) */
    id: finalHref,
    title,
    date,
    meta: meta || (date ? formatDate(date) + " · " + FILE_TYPE : FILE_TYPE),
    fileType: FILE_TYPE,
    href: finalHref,
  };
}

/* Latest pehle. Jin files mein date nahi, wo apne likhe hue order mein neeche */
function sortDocs(files: InvestorDoc[]): InvestorDoc[] {
  return [...files].sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });
}

/* ---------- File name se title ---------- */

/** File ka naam, ya [file ka naam, screen par dikhne wala title] */
export type PdfEntry = string | [file: string, title: string];

/**
 * File ke naam se padhne layak title:
 * "12.-Submission-of-Post-Offer-Advertisement.pdf" -> "Submission of Post Offer Advertisement"
 * "Audited-Financial-Statement-2020-21.pdf"        -> "Audited Financial Statement 2020-21"
 * (numbers ke beech ka "-" rehta hai: 2020-21, ISR-1, SH-13)
 */
export function titleFromFile(fileName: string): string {
  const text = fileName
    .replace(/\.pdf$/i, "")
    .replace(/^\d+(\.\d+)*\.-/, "") // "0.1.-", "12.-" jaise numbering hatao
    .replace(/_/g, " ")
    .replace(/([A-Za-z])-(?=[A-Za-z])/g, "$1 ") // letters ke beech ka "-"
    .replace(/([a-z])-(?=\d)/g, "$1 ") // "of-41st" -> "of 41st" (ISR-1, SH-13 waise hi rahenge)
    .replace(/\s+-\s+/g, " – ")
    .replace(/\s+/g, " ")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Ek folder ki saari PDFs ek saath:
 * pdfs("Policies and Disclosures", ["Archival-Policy.pdf", ...], "Policy")
 * Jo order likhoge, wahi order screen par (date nahi di to sorting nahi hoti).
 */
export function pdfs(dir: string, entries: PdfEntry[], label?: string): InvestorDoc[] {
  return entries.map((entry) => {
    const [file, title] = typeof entry === "string" ? [entry, ""] : entry;
    return doc(title || titleFromFile(file), {
      dir,
      file,
      meta: label ? `${label} · ${FILE_TYPE}` : undefined,
    });
  });
}

/** Folder (andar files aur sub-folders dono ho sakte hain) */
export function folder(title: string, opts: FolderOptions = {}): InvestorFolder {
  const { id, subtitle = "", files = [], folders = [] } = opts;
  return {
    id: id || slugify(title),
    title,
    subtitle,
    files: sortDocs(files),
    folders,
  };
}

/** Ek tab ka poora data. Root par seedhi files bhi ho sakti hain aur folders bhi. */
export function defineTab(opts: TabOptions): InvestorTab {
  const {
    id,
    label,
    title,
    subtitle = "",
    notice = "",
    layout = "accordion",
    files = [],
    folders = [],
  } = opts;
  return {
    id,
    label,
    title: title || label,
    subtitle,
    notice,
    layout,
    files: sortDocs(files),
    folders,
  };
}
