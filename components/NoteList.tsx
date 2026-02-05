import type { Notes } from "@/types/notes";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import NoteItem from "./NoteItem";

type NoteListProps = {
  notes: Notes;
};

const NoteList: React.FC<NoteListProps> = ({ notes }) => {
  return (
    <View>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          return <NoteItem note={item} />;
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: 20,
  },
});

export default NoteList;
