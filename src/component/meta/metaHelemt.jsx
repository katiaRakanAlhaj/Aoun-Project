import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const MetaHelmet = () => {
  const { t, i18n } = useTranslation();
  const description = t("site_description");

  // Update the tag already in index.html, so the page never has two descriptions
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [description, i18n.language]);

  return (
    <Helmet>
      <title>{t("site_title")}</title>
    </Helmet>
  );
};

export default MetaHelmet;
