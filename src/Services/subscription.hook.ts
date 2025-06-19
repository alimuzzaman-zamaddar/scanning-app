import { useMutation, useQuery } from "@tanstack/react-query";
import type { UseMutationResult } from "@tanstack/react-query";

import { cancelSubscription, checkoutFunction, FreeTrialFunction, getCurrentSubscriptionDetails, type SubscribePayload } from "./subscription.api";
import { useAuth } from "../Hooks/useAuth";
import toast from "react-hot-toast";

export const useSubscribe = (): UseMutationResult<string, unknown, SubscribePayload> => {
  return useMutation<string, unknown, SubscribePayload>({
    mutationKey: ["subscribe"],
    mutationFn: (payload) => checkoutFunction(payload),
    onSuccess: (data) => {
      window.location.href = data;
    },
    onError: (err) => {
      console.log("Subscription error:", err);
    },
  });
};

export const useCurrentSubscription = () => {
  return useQuery({
    queryKey: ["current-subscription"],
    queryFn: getCurrentSubscriptionDetails,
  });
};


export const useCancelSubscription = () => {
  const { refetchUser } = useAuth(); // Get refetchUser from context
  return useMutation({
    mutationKey: ["cancel-subscription"],  // Unique key for React Query caching
    mutationFn: cancelSubscription,       // The API function for canceling subscription
    onSuccess: (data) => {
      // Handle success here
      console.log("Subscription canceled successfully:", data);
      refetchUser()
    },
    onError: (error) => {
      // Handle errors here
      console.error("Error canceling subscription:", error);
    },
  });
}




// Services/auth.api.hook.ts


export const useFreeTrial = () => {
  return useMutation({
    mutationKey: ["free-trial"],
    mutationFn: FreeTrialFunction,
    onSuccess: (data) => {
      console.log(data);
      toast.success("Redirecting to payment...");
      if (data?.url) {
        window.location.href = data.url; // Redirect to payment gateway or external URL
      }
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Free trial failed. Please try again.");
    },
  });
};