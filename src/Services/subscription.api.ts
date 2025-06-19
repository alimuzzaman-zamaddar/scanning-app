import { redirect } from "react-router";
import getAxiosSecure, { axiosSecure } from "../Hooks/useAxiosSecure";

export type SubscribePayload = {
  slug: string;
  success_redirect_url: string;
  cancel_redirect_url?: string;
};


export const checkoutFunction = async (payload:SubscribePayload) => {
  const { data } = await axiosSecure.post("/api/create-checkout-session", payload);
  return data?.data;
};

export interface CurrentSubscriptionResponse {
  description: string;
  plan: string;
  isSubscriptionActive: boolean;
  expire_date: string;
  userRole: string;
}
export const getCurrentSubscriptionDetails = async (): Promise<CurrentSubscriptionResponse> => {
  const axiosSecure = getAxiosSecure();
  const { data } = await axiosSecure.get("/api/current-subscription-details");
  return data;
};


export const cancelSubscription = async () => {
  try {
    // Send GET request with the Authorization header
    const response = await axiosSecure.get("/api/cancel-subscription");
    
    // Return the response data
    return response.data;
  } catch (error) {
    console.error("Error canceling subscription:", error);
    throw error;  // Rethrow the error to be handled in the hook
  }
};




// Services/auth.api.ts

type FreeTrialPayload = {
  email: string;
  success_redirect_url: string;
  cancel_redirect_url: string;
};

export const FreeTrialFunction = async (payload: FreeTrialPayload) => {
  const axios = getAxiosSecure();
  const formData = new FormData();

  formData.append("email", payload.email);
  formData.append("success_redirect_url", payload.success_redirect_url);
  formData.append("cancel_redirect_url", payload.cancel_redirect_url);

  try {
    const { data } = await axios.post("/api/free-trial", formData, {
      headers: {
        Accept: "application/json",
      },
    });

   
    
    if (data?.success) {
       window.location.href = data.data;// Process or return the success data here
      return data?.data; // Success response data
    } else {
      throw new Error('Free trial registration failed');
    }
  } catch (error) {
    console.error("Error during free trial request:", error);
    throw error; // Re-throw error to handle it in the calling function
  }
};