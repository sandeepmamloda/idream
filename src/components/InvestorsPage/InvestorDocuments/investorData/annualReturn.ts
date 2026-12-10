import { defineTab, doc } from "./helpers";

/* Annual Return ki PDFs Stock Exchange ke saal wale folders mein hain:
   public/files/investor/Stock Exchange Notification/<FY>/Annual Return <year>.pdf */
const SE = "Stock Exchange Notification";

const ret = (fy: string, year: number) =>
  doc(`Annual Return ${year}`, {
    dir: `${SE}/${fy}`,
    file: `Annual Return ${year}.pdf`,
    meta: `FY ${fy} · PDF`,
  });

export default defineTab({
  id: "annual-return",
  label: "Annual Return",
  subtitle: "Annual returns filed under Section 92 of the Companies Act, 2013.",
  files: [
    ret("2025-26", 2025),
    ret("2024-25", 2024),
    ret("2023-24", 2023),
    ret("2022-23", 2022),
    ret("2021-22", 2021),
  ],
});
