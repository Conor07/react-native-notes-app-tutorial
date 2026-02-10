import type { Notes } from "@/types/notes";
import { ID } from "react-native-appwrite";
import databaseService from "./databaseService";

// Appwrite database and table IDs
const databaseId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const tableId = process.env.EXPO_PUBLIC_APPWRITE_TABLE_NOTES_ID;

const noteService = {
  getNotes: async (): Promise<{ data: Notes } | { error: string }> => {
    if (!databaseId || !tableId) {
      const msg = "Missing Appwrite database or table ID in environment.";
      console.error(msg);
      return { error: msg };
    }

    const response = await databaseService.listDocuments(databaseId, tableId);

    if ("error" in response) {
      console.error("Error fetching notes:", response.error);
      return { error: response.error };
    }

    const notes: Notes = response.documents.map((doc: any, idx: number) => ({
      $id: doc.$id ?? doc.id ?? String(idx),
      text:
        typeof doc.text === "string"
          ? doc.text
          : (doc.content ?? JSON.stringify(doc)),
    }));

    return { data: notes };
  },
  addNote: async (
    text: string | null,
  ): Promise<{ data: any } | { error: string }> => {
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
    };

    const response = await databaseService.createDocument(
      databaseId,
      tableId,
      data,
      ID.unique(),
    );

    if ("error" in response) {
      console.error("Error adding note:", response.error);

      return { error: response.error };
    }

    return { data: response.data };
  },
  updateNote: async (
    noteId: string,
    newText: string,
  ): Promise<{ data: any } | { error: string }> => {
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

    if ("error" in response) {
      console.error("Error updating note:", response.error);

      return { error: response.error };
    }

    return { data: response.data };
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

    if ("error" in response) {
      console.error("Error deleting note:", response.error);

      return { error: response.error };
    }

    return { success: true };
  },
};

export default noteService;
