import { useTranslation } from "react-i18next";
import Loader from "../../loader/loader";
import MetaHelmet from "../../meta/metaHelemt";
import ScrollToTop from "../../scrollToTop.js/scrollToTop";
import { useFetchPrivacyPolicy } from "../hook/useFetchPrivacyPolicy";

// The API sends plain text, one item per line, without marking the headings.
// A heading is a short line with no final punctuation, followed by a
// sentence, a definition ("x: y") or a numbered part ("3.1 ...").
const isNumbered = (line) => /^\d+\.\d+\s/.test(line);
const isHeading = (line, next = "") =>
  line.length < 50 &&
  !/[.:;،؛]$/.test(line) &&
  !line.includes(":") &&
  (next.length > 50 || next.includes(":") || isNumbered(next));

const PrivacyPolicyPage = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useFetchPrivacyPolicy();

  if (isLoading) return <Loader />;

  const policy = data?.data?.[0];
  const lines = (policy?.description || "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && line !== policy.title?.trim());

  return (
    <div className="w-full bg-white lg:py-[5rem] py-[3rem] min-h-[50vh]">
      <ScrollToTop />
      <MetaHelmet />
      {policy ? (
        <div dir="auto" className="container1 mx-auto px-4 md:px-0">
          <h1 className="text-primary font-bold lg:text-[2.5rem] text-[1.7rem] mb-[1.5rem]">
            {policy.title}
          </h1>
          {lines.map((line, index) => {
            if (isNumbered(line)) {
              return (
                <h3 key={index} className="text-dark font-bold text-lg mt-[1.2rem] mb-2">
                  {line}
                </h3>
              );
            }
            if (isHeading(line, lines[index + 1])) {
              return (
                <h2 key={index} className="text-primary font-bold text-[1.4rem] mt-[2rem] mb-2">
                  {line}
                </h2>
              );
            }
            return (
              <p key={index} className="text-[#525252] text-lg leading-[2.2rem]">
                {line}
              </p>
            );
          })}
        </div>
      ) : (
        <p className="text-[#525252] text-lg text-center px-4">
          {t("privacy_unavailable")}
        </p>
      )}
    </div>
  );
};
export default PrivacyPolicyPage;
