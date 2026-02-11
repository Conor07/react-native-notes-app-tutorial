import { database } from "./appwrite";

type ListResponse = { data: any[]; error: string | null };

const databaseService = {
  listDocuments: async (
    databaseId: string,
    tableId: string,
    queries: any[] = [],
  ): Promise<ListResponse> => {
    try {
      const response = await database.listDocuments(
        databaseId,
        tableId,
        queries,
      );

      return { data: response.documents ?? [], error: null };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      console.error("Error fetching documents:", message);

      return { data: [], error: message };
    }
  },
  createDocument: async (
    databaseId: string,
    tableId: string,
    data: Record<string, any>,
    id: string | null = null,
  ): Promise<any> => {
    try {
      const documentId = id ?? "unique()";

      const response = await database.createDocument(
        databaseId,
        tableId,
        documentId,
        data,
      );
      return { data: response };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      console.error("Error creating document:", message);

      return { error: message };
    }
  },
  deleteDocument: async (
    databaseId: string,
    tableId: string,
    documentId: string,
  ): Promise<{ success: boolean } | { error: string }> => {
    try {
      await database.deleteDocument(databaseId, tableId, documentId);

      return { success: true };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      console.error("Error deleting document:", message);

      return { error: message };
    }
  },
  updateDocument: async (
    databaseId: string,
    tableId: string,
    documentId: string,
    data: Record<string, any>,
  ): Promise<any> => {
    try {
      const response = await database.updateDocument(
        databaseId,
        tableId,
        documentId,
        data,
      );

      return { data: response };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      console.error("Error updating document:", message);

      return { error: message };
    }
  },
};

export default databaseService;
