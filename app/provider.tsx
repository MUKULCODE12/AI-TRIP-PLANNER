"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

type UserType = {
  _id: Id<"UserTable">;
  name: string;
  email: string;
  imageUrl: string;
};

type UserContextType = {
  userDetail: UserType | null;
  setUserDetail: React.Dispatch<React.SetStateAction<UserType | null>>;
  loading: boolean; // Add a loading state to the context
};

const UserDetailContext = createContext<UserContextType | null>(null);

export const UserDetailProvider = ({ children }: { children: React.ReactNode }) => {
  const [userDetail, setUserDetail] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true); // Track if user is being fetched

  const createUser = useMutation(api.user.CreateNewUser);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        // This should ideally come from Clerk/Auth0 etc.
        const authUser = {
          name: "Test User",
          email: "test@gmail.com",
          imageUrl: "",
        };

        const user = await createUser(authUser);
        setUserDetail(user); 
      } catch (err) {
        console.error("User load error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [createUser]);

  return (
    // Pass loading state so components know to wait
    <UserDetailContext.Provider value={{ userDetail, setUserDetail, loading }}>
      {children}
    </UserDetailContext.Provider>
  );
};

export const useUserDetail = () => {
  const context = useContext(UserDetailContext);
  if (!context) {
    throw new Error("useUserDetail must be used inside UserDetailProvider");
  }
  return context;
};