import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { startAnalytics } from "./analytics";

const STORAGE_KEY = "cookieConsent"; // "accepted" or "rejected"

const CookieBanner = () => {
  const { t, i18n } = useTranslation();
  const [consent, setConsent] = useState(() =>
    localStorage.getItem(STORAGE_KEY),
  );

  useEffect(() => {
    if (consent === "accepted") startAnalytics();
  }, [consent]);

  const choose = (value) => {
    localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  };

  if (consent) return null;

  return (
    <div
      role="region"
      aria-label={t("cookies.message")}
      className="sticky bottom-0 z-40 bg-white border-t-2 border-[#009444] shadow-[0_-4px_24px_rgba(0,0,0,0.12)]"
    >
      <div className="container1 mx-auto px-4 md:px-0 py-[1.2rem] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[#525252] text-center md:text-start">
          {t("cookies.message")}{" "}
          <Link
            to={`/${i18n.language}/Privacy`}
            target="_blank"
            className="text-[#009444] font-bold underline"
          >
            {t("footer.privacy_policy")}
          </Link>
        </p>
        <div className="flex gap-x-3 shrink-0">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="h-[3rem] w-[8rem] rounded-md border-2 border-[#009444] bg-[#009444] text-white font-bold cursor-pointer"
          >
            {t("cookies.accept")}
          </button>
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="h-[3rem] w-[8rem] rounded-md border-2 border-[#009444] bg-white text-[#009444] font-bold cursor-pointer"
          >
            {t("cookies.reject")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
