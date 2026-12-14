import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next";
import { fetchCondations } from "../api/fetchCondations";
export const useFetchCondations = () => {
    const { i18n } = useTranslation();
    return useQuery({
        // The API answers per language, so each language is cached separately
        queryKey: ["v2/condations", i18n.language],
        queryFn: fetchCondations,
    });
}
