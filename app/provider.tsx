"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { useUser } from "@clerk/nextjs";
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
  loading: boolean;
};

const UserDetailContext = createContext<UserContextType | null>(null);

export const UserDetailProvider = ({ children }: { children: React.ReactNode }) => {
  const [userDetail, setUserDetail] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  const { user: clerkUser, isLoaded: isClerkLoaded } = useUser();
  const createUser = useMutation(api.user.CreateNewUser);

  useEffect(() => {
    const loadUser = async () => {
      if (!isClerkLoaded) return;

      if (!clerkUser) {
        setUserDetail(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const user = await createUser({
          name: clerkUser.fullName ?? clerkUser.firstName ?? "User",
          email: clerkUser.primaryEmailAddress?.emailAddress ?? "",
          imageUrl: clerkUser.imageUrl ?? "",
        });
        setUserDetail(user);
      } catch (err) {
        console.error("User load error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [clerkUser, isClerkLoaded, createUser]);

  return (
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