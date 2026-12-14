import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next";
import { fetchDeliveryPolicy } from "../api/fetchDeliveryPolicy";
export const useFetchDeliveryPolicy = () => {
    const { i18n } = useTranslation();
    return useQuery({
        // The API answers per language, so each language is cached separately
        queryKey: ["v2/delivery-policy", i18n.language],
        queryFn: fetchDeliveryPolicy,
    });
}
