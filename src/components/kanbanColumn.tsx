import { Card } from "@/src/api/kanbanApi";
import { useKanbanStore } from "@/src/store/useKanbanStore";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import DraggableFlatList, { RenderItemParams } from "react-native-draggable-flatlist";

export default function KanbanColumn({ column }: { column: any }) {
  const { addCard, moveCard } = useKanbanStore();
  const [text, setText] = useState("");

  const renderItem = useCallback(
    ({ item, drag }: RenderItemParams<Card>) => (
      <TouchableOpacity onLongPress={drag} style={styles.card}>
        <Text style={styles.cardText}>{item.title}</Text>
      </TouchableOpacity>
    ),
    []
  );

  return (
    <View style={styles.column}>
      <Text style={styles.title}>{column.title}</Text>

      <DraggableFlatList
        data={column.cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onDragEnd={({ data }) => {
          const moved = data[data.length - 1];
          if (moved) moveCard(moved.id, column.id);
        }}
      />

      <View style={styles.addArea}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Yeni kart..."
          style={styles.input}
        />
        <TouchableOpacity
          onPress={() => {
            if (!text) return;
            addCard(column.id, text);
            setText("");
          }}
          style={styles.addBtn}
        >
          <Text style={{ color: "#fff" }}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { width: 280, backgroundColor: "#111", borderRadius: 16, padding: 12 },
  title: { color: "#fff", marginBottom: 10 },
  card: { backgroundColor: "#1e1e1e", padding: 12, borderRadius: 10, marginBottom: 8 },
  cardText: { color: "#fff" },
  addArea: { flexDirection: "row", marginTop: 10 },
  input: { flex: 1, backgroundColor: "#222", color: "#fff", padding: 8, borderRadius: 8 },
  addBtn: { marginLeft: 6, backgroundColor: "#007AFF", padding: 12, borderRadius: 8 }
});
