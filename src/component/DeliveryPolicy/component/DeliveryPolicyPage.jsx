import { useTranslation } from "react-i18next";
import Loader from "../../loader/loader";
import MetaHelmet from "../../meta/metaHelemt";
import ScrollToTop from "../../scrollToTop.js/scrollToTop";
import { useFetchDeliveryPolicy } from "../hook/useFetchDeliveryPolicy";

const DeliveryPolicyPage = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useFetchDeliveryPolicy();

  if (isLoading) return <Loader />;

  // The API sends items as a list in one language and as an object
  // ({ id: { content } }) in another. Object.values reads both.
  const items = Object.values(data?.data?.items || {}).filter(
    (item) => item?.content,
  );

  return (
    <div className="w-full bg-white lg:py-[5rem] py-[3rem] min-h-[50vh]">
      <ScrollToTop />
      <MetaHelmet />
      <div className="container1 mx-auto px-4 md:px-0">
        <h1 className="text-primary font-bold lg:text-[2.5rem] text-[1.7rem] mb-[1.5rem]">
          {data?.data?.title || t("footer.shipping_policy")}
        </h1>
        {items.length > 0 ? (
          <ul
            dir="auto"
            className="list-disc ps-[1.5rem] space-y-[0.8rem] marker:text-[#009444]"
          >
            {items.map((item, index) => (
              <li key={index} className="text-[#525252] text-lg leading-[2.2rem]">
                {item.content}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[#525252] text-lg">{t("delivery_unavailable")}</p>
        )}
      </div>
    </div>
  );
};
export default DeliveryPolicyPage;
