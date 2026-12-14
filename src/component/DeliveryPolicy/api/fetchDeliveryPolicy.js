import client from "../../../api/client";
export const fetchDeliveryPolicy = async () => {
    const response = await client.get("/v2/delivery-policy");
    return response.data || []; // Return empty array if no data
};