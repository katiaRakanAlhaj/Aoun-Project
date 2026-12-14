import { useTranslation } from "react-i18next";
import Loader from "../../loader/loader";
import MetaHelmet from "../../meta/metaHelemt";
import ScrollToTop from "../../scrollToTop.js/scrollToTop";
import { useFetchCondations } from "../hook/useFetchCondations";

const CondationsPage = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useFetchCondations();

  if (isLoading) return <Loader />;

  const title = data?.data?.title;
  // The API sends "" instead of a list when a language has no conditions
  const condations = Array.isArray(data?.data?.condations)
    ? data.data.condations
    : [];

  return (
    <div className="w-full bg-white lg:py-[5rem] py-[3rem] min-h-[50vh]">
      <ScrollToTop />
      <MetaHelmet />
      <div className="container1 mx-auto px-4 md:px-0">
        <h1 className="text-primary font-bold lg:text-[2.5rem] text-[1.7rem] mb-[1.5rem]">
          {t("footer.terms_and_conditions")}
        </h1>
        {condations.length > 0 ? (
          <div dir="auto">
            {title && (
              <h2 className="text-dark font-bold text-[1.4rem] mb-[1rem]">
                {title}
              </h2>
            )}
            <ol className="list-decimal ps-[1.5rem] space-y-[0.8rem] marker:text-[#009444] marker:font-bold">
              {condations.map((item, index) => (
                <li key={index} className="text-[#525252] text-lg leading-[2.2rem]">
                  {item.content}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <p className="text-[#525252] text-lg">{t("terms_unavailable")}</p>
        )}
      </div>
    </div>
  );
};
export default CondationsPage;
