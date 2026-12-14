import client from "../../../api/client";
export const fetchCondations = async() => {
    const response = await client.get("/v2/condations");
    return response.data || []; // Return empty array if no data
};