import i18next from "i18next";
const ProductImage = () => {
  return (
    <div className="relative w-full lg:h-[24rem] h-[19rem] bg-[linear-gradient(to_right,#009444,#1FA958)]">
      <div
        className={`absolute ${i18next.language == "ar" ? "lg:right-[4rem] right-[2rem]" : "lg:left-[4rem] left-[2rem]"} md:top-1/4 top-[1rem] mt-[1.5rem]`}
      >
        <h1 className="lg:text-[2.5rem] text-[1.5rem] font-bold text-white">
          {i18next.t("ProductImage.products_showroom")}{" "}
        </h1>
        <p className="text-white md:w-[90%] lg:text-[1.4rem] text-[1rem] mt-3 leading-9">
          {i18next.t("ProductImage.products_description")}{" "}
        </p>
      </div>
    </div>
  );
};
export default ProductImage;
