import { useEffect, useState, useCallback } from "react";
import {
  getStudentProfile,
  getStudentFees,
  getStudentPayments,
} from "../api/studentApi";
import { showError } from "../utils/toast";

export const useStudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [fees, setFees] = useState(null);
  const [feeHistory, setFeeHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileMissing, setProfileMissing] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const loadDashboard = useCallback(async (signal) => {
    setLoading(true);

  //   try {
  //     const [profileRes, feesRes, paymentsRes] = await Promise.all([
  //       getStudentProfile({ signal }),
  //       getStudentFees({ signal }),
  //       getStudentPayments({ signal }),
  //     ]);

  //     const profileData = profileRes?.data?.data;

  //     // ✅ Profile exists
  //     setProfile(profileData);
  //     setProfileMissing(false);

  //     const feesData = feesRes?.data?.data || {};
  //     setFees({
  //       total: feesData.total || 0,
  //       paid: feesData.paid || 0,
  //       partiallyPaid: feesData.partiallyPaid || 0,
  //       pending: feesData.pending || 0,
  //     });

  //     const payments = paymentsRes?.data?.data || [];
  //     setFeeHistory(Array.isArray(payments) ? payments : []);
  //   } catch (err) {
  //     // ✅ NEW USER: profile not created yet
  //     if (err.response?.status === 404) {
  //       setProfile(null);
  //       setProfileMissing(true);
  //       setFees(null);
  //       setFeeHistory([]);
  //     } else if (err.name !== "CanceledError") {
  //       console.error(err);
  //       showError("Unable to load dashboard data");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // }, []);
          try {
          // ✅ Fetch profile first
          const profileRes = await getStudentProfile({ signal });
          const profileData = profileRes?.data?.data;

          // 🆕 Profile does not exist → show AddProfileDetails
          if (!profileData) {
            setProfileMissing(true);
            setProfile(null);
            setFees(null);
            setFeeHistory([]);
            return;
          }

          // ✅ Profile exists
          setProfileMissing(false);
          setProfile({
            ...profileData,
            photo: profileData.photo_url || "/default-profile.png", // fallback photo
          });

          // ⬇️ Only fetch fees & payments if profile exists
          const [feesRes, paymentsRes] = await Promise.all([
            getStudentFees({ signal }),
            getStudentPayments({ signal }),
          ]);

          const feesData = feesRes?.data?.data || {};
          setFees({
            total: feesData.total || 0,
            paid: feesData.paid || 0,
            partiallyPaid: feesData.partiallyPaid || 0,
            pending: feesData.pending || 0,
          });

          const payments = paymentsRes?.data?.data || [];
          setFeeHistory(Array.isArray(payments) ? payments : []);
        } catch (err) {
          // 🧠 Profile not created yet
          if (err.response?.status === 404) {
            setProfileMissing(true);
            setProfile(null);
            setFees(null);
            setFeeHistory([]);
            return;
          }

          // ✅ Ignore canceled requests
          if (err.name !== "CanceledError") {
            console.error(err);
            showError("Unable to load dashboard data");
          }
        } finally {
          setLoading(false);
        }
      }, []);

  const retry = () => setRetryCount((c) => c + 1);

  useEffect(() => {
    const controller = new AbortController();
    loadDashboard(controller.signal);

    return () => controller.abort();
  }, [loadDashboard, retryCount]);

  return {
    profile,
    setProfile,        // 🔥 used after create/update
    fees,
    feeHistory,
    loading,
    profileMissing,    // 🔥 KEY FLAG
    retry,
  };
};
