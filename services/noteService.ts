import type { Notes } from "@/types/notes";
import { ID, Query } from "react-native-appwrite";
import databaseService from "./databaseService";

// Appwrite database and table IDs
const databaseId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const tableId = process.env.EXPO_PUBLIC_APPWRITE_TABLE_NOTES_ID;

const noteService = {
  getNotes: async (
    userId: string,
  ): Promise<{ data: Notes; error: string | null }> => {
    if (!databaseId || !tableId) {
      const msg = "Missing Appwrite database or table ID in environment.";
      console.error(msg);
      return { data: [], error: msg };
    }

    if (!userId) {
      const msg = "User ID is required to fetch notes.";

      console.error(msg);

      return { data: [], error: msg };
    }

    try {
      const response = await databaseService.listDocuments(
        databaseId,
        tableId,
        [Query.equal("user_id", userId)],
      );

      if (response?.error) {
        console.error("Error fetching notes:", response.error);
        return { data: [], error: response.error };
      }

      const notes: Notes = (response as any).data.map(
        (doc: any, idx: number) => ({
          $id: doc.$id ?? doc.id ?? String(idx),
          text:
            typeof doc.text === "string"
              ? doc.text
              : (doc.content ?? JSON.stringify(doc)),
        }),
      );

      return { data: notes, error: null };
    } catch (error: any) {
      console.error("Error fetching notes:", error);

      return { data: [], error: error.message || "Failed to fetch notes." };
    }
  },
  addNote: async (
    userId: string,
    text: string | null,
  ): Promise<{ data: any; error: string | null } | { error: string }> => {
    if (!databaseId || !tableId) {
      const msg = "Missing Appwrite database or table ID in environment.";
      console.error(msg);
      return { error: msg };
    }

    if (text === null || text.trim() === "") {
      const msg = "Note text cannot be empty.";
      console.error(msg);
      return { error: msg };
    }

    const data = {
      text,
      createdAt: new Date().toISOString(),
      user_id: userId,
    };

    const response = await databaseService.createDocument(
      databaseId,
      tableId,
      data,
      ID.unique(),
    );

    if (response?.error) {
      console.error("Error adding note:", response.error);

      return { error: response.error };
    }

    return { data: response.data, error: null };
  },
  updateNote: async (
    noteId: string,
    newText: string,
  ): Promise<{ data: any; error: string | null } | { error: string }> => {
    if (!databaseId || !tableId) {
      const msg = "Missing Appwrite database or table ID in environment.";
      console.error(msg);
      return { error: msg };
    }

    if (newText.trim() === "") {
      const msg = "Note text cannot be empty.";
      console.error(msg);
      return { error: msg };
    }

    const data = {
      text: newText,
      //   updatedAt: new Date().toISOString(),
    };

    const response = await databaseService.updateDocument(
      databaseId,
      tableId,
      noteId,
      data,
    );

    if (response?.error) {
      console.error("Error updating note:", response.error);

      return { data: null, error: response.error };
    }

    return { data: response.data, error: null };
  },
  deleteNote: async (
    noteId: string,
  ): Promise<{ success: boolean } | { error: string }> => {
    if (!databaseId || !tableId) {
      const msg = "Missing Appwrite database or table ID in environment.";
      console.error(msg);
      return { error: msg };
    }

    if (!noteId) {
      const msg = "Note ID is required for deletion.";
      console.error(msg);
      return { error: msg };
    }

    const response = await databaseService.deleteDocument(
      databaseId,
      tableId,
      noteId,
    );

    if ("error" in response && response.error) {
      console.error("Error deleting note:", response.error);

      return { error: response.error };
    }

    return { success: true };
  },
};

export default noteService;
