VAULTY v1.6.1  (designed by SM)
Your life. One secure place.

WHAT'S IN THIS FOLDER
  index.html            the whole app (works offline)
  jspdf.umd.min.js      makes the PDF summaries (jsPDF, MIT licence)
  pdf.min.js, pdf.worker.min.js   read payslip PDFs on the phone (pdf.js, Apache-2.0)
  sw.js                 makes it work offline after the first open
  manifest.json         lets phones install it like an app
  icon-*.png            app icons

PUT IT ONLINE (GitHub Pages, free, about 10 minutes)
  1. github.com -> New repository -> name it "vaulty" -> Public -> Create.
  2. "uploading an existing file" -> drag ALL files from this folder (not the folder itself) -> Commit.
  3. Settings -> Pages -> Source: "Deploy from a branch" -> Branch: main, folder: / (root) -> Save.
  4. After 1-2 minutes the link appears at the top of that page:
       https://<your-github-username>.github.io/vaulty/
  The link only delivers the app. No one's data ever goes to GitHub or anywhere else.

INSTALL ON A PHONE
  Android (Chrome): open the link -> menu (three dots) -> "Install app" / "Add to Home screen".
  iPhone (Safari only): open the link -> Share -> "Add to Home Screen".
    Always open Vaulty from that icon. Used inside Safari, iOS may wipe its data
    if it isn't opened for 7 days.

UPDATING LATER
  Upload the new files over the old ones in the same repository (version.json tells phones
  a new version exists). In the app: Settings -> Check for updates, or tap the
  "Update available" banner on Home. Data is untouched.

IMPORTING FROM ANOTHER APP
  Money tab -> Transactions -> "Import from another app" (or Settings -> Import spending data).
  Reads .xlsx or .csv: Money Manager exports, bank statements (debit/credit columns),
  or any sheet with a date and an amount column. The file is read on the phone only.
  Transfers and future-dated rows are skipped by default; re-importing skips duplicates;
  Settings -> "Undo import" removes a whole import in one go.

ADDING FROM SMS / EMAIL
  Money -> "From SMS / email". Paste one or more bank, UPI or card messages (or email alert text).
  Android: after installing, long-press a bank SMS -> Share -> Vaulty.
  Vaulty fills in amount, paid to, date, account and a suggested category; you check and save.
  It learns: change a category once and the same merchant is filed that way next time.
  Vaulty never reads your messages by itself. Only what you paste or share.

FINGERPRINT / FACE ID
  Settings -> Fingerprint / Face ID unlock. Creates a "Vaulty unlock" passkey on the phone.
  The PIN always keeps working. Needs a recent Android (Chrome, Google Password Manager)
  or iPhone (iOS 18 or later); on older phones Vaulty says it's not available.

FAMILY PROFILES
  Tap the round initials (top right on Home) -> Add family member. Each person's money, vault,
  vehicles, health and house records are separate; one PIN opens the app for the whole family.
  Family overview shows everyone's spending, dues and net worth together.

IMPORTANT FOR EVERY USER
  - Data lives only on that phone, encrypted with the user's 6-digit PIN.
  - A forgotten PIN cannot be recovered by anyone. Only a backup file helps.
  - Settings -> Create encrypted backup, monthly. Keep the file off the phone
    (Drive, pen drive, email to self). It needs the backup password to open.
  - Clearing browser/site data or uninstalling the app deletes the vault.
  - Saving a card's CVV is optional and at the user's own risk.

Includes fflate 0.8.2 (MIT) for .xlsx files, jsPDF 4.2.1 (MIT) for PDF summaries and pdf.js 6.4.299 (Apache-2.0) for reading payslips.
