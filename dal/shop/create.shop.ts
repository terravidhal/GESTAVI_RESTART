import { CreateShopInput } from "@/types/shop";


// export const CreateShop = async (shopData: CreateShopInput,company: any) => {
export const CreateShop = async (shopData: any,company: any) => {
  console.log("creating a shop for company:", company);
shopData.company_id = company.id;
  const options = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${company.accessToken}`,
      "Content-Type": "application/json",
      "X-Company": company.id,
    },
    body: JSON.stringify(shopData)
  };

  try {
    const res = await fetch(
      "https://api-staging.genuka.com/2023-11/admin/shops",
      options
    );
    console.log("Response status:", res.status);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res}`);
    }
    
    const data = await res.json();
    console.log("Shop created successfully:", data);
    return data;
  } catch (err) {
    console.error("Error creating shop:", err);
    throw err;
  }
};