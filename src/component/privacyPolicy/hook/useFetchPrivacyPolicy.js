import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next";
import { fetchPrivacyPolicy } from "../api/fetchPrivacyPolicy";
export const useFetchPrivacyPolicy = () => {
    const { i18n } = useTranslation();
    return useQuery({
        // The API answers per language, so each language is cached separately
        queryKey: ["v2/privacy-policy", i18n.language],
        queryFn: fetchPrivacyPolicy,
    });
}
