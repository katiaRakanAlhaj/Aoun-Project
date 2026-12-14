import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next";
import { fetchReturns } from "../api/fetchReturns";
export const useFetchReturns = () => {
    const { i18n } = useTranslation();
    return useQuery({
        // The API answers per language, so each language is cached separately
        queryKey: ["v2/returns", i18n.language],
        queryFn: fetchReturns,
    });
}
