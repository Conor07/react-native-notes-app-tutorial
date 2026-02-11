import { Note } from "@/types/notes";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type NoteItemProps = {
  note: Note;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editedText, setEditedText] = useState<string>(note.text);

  const inputRef = useRef<any>(null);

  const handleSave = () => {
    if (editedText.trim() === "") return;

    onEdit(note.$id, editedText);

    setIsEditing(false);
  };

  return (
    <View style={styles.noteItem}>
      {isEditing ? (
        <TextInput
          ref={inputRef as any}
          style={styles.editInput}
          value={editedText}
          onChangeText={setEditedText}
          autoFocus
          onSubmitEditing={handleSave}
          returnKeyType="done"
        />
      ) : (
        <Text style={styles.noteText}>{note.text}</Text>
      )}

      <View style={styles.actions}>
        {isEditing ? (
          <TouchableOpacity
            onPress={() => {
              handleSave();

              inputRef.current?.blur();
            }}
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              setIsEditing(true);
            }}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity onPress={() => onDelete(note.$id)}>
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  noteItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    alignSelf: "stretch",
    padding: 15,
    borderRadius: 5,
    marginVertical: 5,
  },
  noteText: {
    fontSize: 18,
  },
  deleteText: {
    color: "red",
    fontSize: 18,
  },
  editInput: {
    fontSize: 18,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginLeft: 10,
  },
  editText: {
    color: "#007bff",
    fontSize: 16,
  },
  saveText: {
    color: "green",
    fontSize: 16,
  },
});

export default NoteItem;
