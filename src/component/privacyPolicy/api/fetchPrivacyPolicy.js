import client from "../../../api/client";
export const fetchPrivacyPolicy = async() => {
    const response = await client.get("/v2/privacy-policy");
    return response.data || []; // Return empty array if no data
};