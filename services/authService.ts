import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

const authService = {
  async register(
    email: string,
    password: string,
  ): Promise<Models.User | { error: string }> {
    try {
      const response = await account.create(ID.unique(), email, password);

      return response;
    } catch (error: any) {
      return { error: error.message || "Registration failed" };
    }
  },
  async login(
    email: string,
    password: string,
  ): Promise<Models.Session | { error: string }> {
    try {
      const response = await account.createEmailPasswordSession(
        email,
        password,
      );

      return response;
    } catch (error: any) {
      return {
        error: error.message || "Login failed, please check your credentials",
      };
    }
  },
  async getUser(): Promise<Models.User | null> {
    try {
      const user = await account.get();

      return user;
    } catch (error) {
      return null;
    }
  },
  async logout(): Promise<{ success: boolean } | { error: string }> {
    try {
      await account.deleteSession("current");

      return { success: true };
    } catch (error: any) {
      return { error: error.message || "Logout failed, please try again" };
    }
  },
};

export default authService;
