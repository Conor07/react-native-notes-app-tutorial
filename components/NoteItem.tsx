import { Note } from "@/types/notes";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type NoteItemProps = {
  note: Note;
};

const NoteItem: React.FC<NoteItemProps> = ({ note }) => {
  return (
    <View style={styles.noteItem}>
      <Text style={styles.noteText}>{note.text}</Text>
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
});

export default NoteItem;
