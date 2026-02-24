"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";


type UserType = {
  _id: Id<"UserTable">;   // ✅ CORRECT
  name: string;
  email: string;
  imageUrl: string;
};


type UserContextType = {
  userDetail: UserType | null;
};

const UserDetailContext = createContext<UserContextType | null>(null);

export function UserDetailProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userDetail, setUserDetail] = useState<UserType | null>(null);

  const createUser = useMutation(api.user.CreateNewUser);

  useEffect(() => {
    const initUser = async () => {
      try {
        const user = await createUser({
          name: "Rahul",
          email: "rahul@test.com",
          imageUrl: "",
        });

        setUserDetail(user);
      } catch (error) {
        console.error("User init error:", error);
      }
    };

    initUser();
  }, []);

  return (
    <UserDetailContext.Provider value={{ userDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
}

export function useUserDetail() {
  const context = useContext(UserDetailContext);
  if (!context) {
    throw new Error("useUserDetail must be inside UserDetailProvider");
  }
  return context;
}
