import KanbanColumn from "@/src/components/kanbanColumn";
import { useKanbanStore } from "@/src/store/useKanbanStore";
import React, { useEffect } from "react";
import { SafeAreaView, ScrollView } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  const { columns, initBoard } = useKanbanStore();

  useEffect(() => {
    initBoard();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {columns.map(col => (
            <KanbanColumn key={col.id} column={col} />
          ))}
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
