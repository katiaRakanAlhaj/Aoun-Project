import i18next from "i18next";

// Corrections for English titles that the API returns wrong or untranslated.
// Remove an entry once its title is fixed in the API.
const englishTitles = {
  "إدارة الحسابات والصلاحيات": "Account Management",
  "Government agencies": "Success Partners",
  "support agencies": "Support Agencies",
  "participating companies": "Participating Companies",
};

export const fixApiTitle = (title) =>
  i18next.language === "en" ? (englishTitles[title] ?? title) : title;
