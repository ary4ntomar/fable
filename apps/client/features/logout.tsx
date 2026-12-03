// "use client";

// import { useState } from "react";
// import axios from "axios";

//  const [isLoggingOut, setIsLoggingOut] = useState(false);
//  const [error, setError] = useState("");

//  async function handleLogout() {
//   if (isLoggingOut) return;

//   setIsLoggingOut(true);
//   setError("");

//   try {
//     const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
//     await axios.post(`${apiURL}/auth/logout`, null, {
//       withCredentials: true,
//     });

//     window.location.replace("/");
//   } catch {
//     setError("Couldn’t log out. Please try again.");
//     setIsLoggingOut(false);
//   }
// }
