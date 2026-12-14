import client from "../../../api/client";
export const fetchReturns= async() => {
    const response = await client.get("/v2/return-policy");
    return response.data || []; // Return empty array if no data
};