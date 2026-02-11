import AddNoteModal from "@/components/AddNoteModal";
import NoteList from "@/components/NoteList";
import { useAuth } from "@/contexts/authContext";
import noteService from "@/services/noteService";
import type { Notes } from "@/types/notes";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const NotesScreen = () => {
  const router = useRouter();

  const { user, loading: authLoading } = useAuth();

  const [notes, setNotes] = useState<Notes>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [newNote, setNewNote] = useState<string>("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/auth");
    }
  }, [user, authLoading]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await noteService.getNotes(user!.$id);

      console.log("response: ", response);

      if (response?.error) {
        setError(response.error);

        Alert.alert("Error", response.error);

        return;
      }

      setNotes(response.data as Notes);

      setError(null);
    } catch (err) {
      setError("Failed to fetch notes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const addNote = async () => {
    if (newNote.trim() === "" || !user?.$id) return;

    const response = await noteService.addNote(user.$id, newNote);

    if ("error" in response && response.error) {
      Alert.alert("Error", response.error);
    } else if ("data" in response && response.data) {
      setNotes((prevNotes) => [...prevNotes, response.data]);
    }

    setNewNote("");

    setModalVisible(false);
  };

  const onDelete = async (id: string) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const response = await noteService.deleteNote(id);

          if ("error" in response && response.error) {
            Alert.alert("Error", response.error);
          } else {
            setNotes((prevNotes) =>
              prevNotes.filter((note) => note.$id !== id),
            );
          }
        },
      },
    ]);
  };

  const onEdit = async (id: string, newText: string) => {
    if (newText.trim() === "") return;

    const response = await noteService.updateNote(id, newText);

    if (response?.error) {
      Alert.alert("Error", response.error);
    } else {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.$id === id ? { ...note, text: newText } : note,
        ),
      );
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#007bff"
          style={{ marginTop: 50 }}
        />
      ) : (
        <>
          {error && <Text style={styles.errorText}>{error}</Text>}

          {notes.length === 0 ? (
            <Text style={styles.noNotesText}>
              No notes. Add a note using the button below!
            </Text>
          ) : (
            <NoteList notes={notes} onDelete={onDelete} onEdit={onEdit} />
          )}
        </>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          setModalVisible(true);
        }}
      >
        <Text style={styles.addButtonText}>+ Add Note</Text>
      </TouchableOpacity>

      <AddNoteModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        newNote={newNote}
        setNewNote={setNewNote}
        addNote={addNote}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    fontSize: 16,
  },
  noNotesText: {
    textAlign: "center",
    marginTop: 15,
    fontSize: 18,
    fontWeight: "bold",
    color: "#555",
  },
});

export default NotesScreen;
