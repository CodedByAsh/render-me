// "use client";

// import { useAuth } from "@/lib/authContext";
// import { PersonalInfo } from "@/lib/types";

// import { useEffect, useState } from "react";

// export function useResumeData(uid: string | null) {
//   const { user } = useAuth();
//   const defaultUser = {
//     name: user?.displayName || "Account has no username",
//     email: user?.email || "account has no email address",
//     contact: user?.phoneNumber || "Account has no phone number",
//   };

//   const [userPersonalInfo, setUserPersonalInfo] = useState<PersonalInfo | null>(
//     defaultUser
//   );
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     //GET Request
//     setLoading(true);
//     const fetchResumeData = async () => {
//       try {
//         const response = await fetch(`/api/resume?uid=${uid}`);
//         if (!response.ok) {
//           throw new Error("Failed to fetch resume data");
//         }
//         const data: ResumeInfo = await response.json();
//         setUserPersonalInfo(data);
//       } catch (error) {
//         setError("failed to fetch resume data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchResumeData();
//   }, [uid]);

//   const updateResumeData = async (formData: ResumeInfo) => {
//     if (!uid) return;
//     setLoading(true);
//     try {
//       const response = await fetch("/api/resume", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ uid, formData }),
//       });
//       const result = await response.json();
//       if (result.success) {
//         setUserPersonalInfo(formData);
//       } else {
//         throw new Error(result.error || "Failed to update resume data");
//       }
//     } catch (error) {
//       setError("Failed to update resume data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { userPersonalInfo, loading, error, updateResumeData };
// }
