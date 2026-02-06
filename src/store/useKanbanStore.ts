import {
  Board,
  Card,
  Column,
  createCard,
  createColumn,
  getBoardById,
  getBoards,
  moveCardApi
} from "@/src/api/kanbanApi";
import { create } from "zustand";

interface KanbanState {
  board: Board | null;
  columns: Column[];
  initBoard: () => Promise<void>;
  addColumn: (title: string) => Promise<void>;
  addCard: (columnId: string, title: string) => Promise<void>;
  moveCard: (cardId: string, targetColumnId: string) => Promise<void>;
}

export const useKanbanStore = create<KanbanState>((set, get) => ({
  board: null,
  columns: [],

  initBoard: async () => {
    try {
      const boards = await getBoards();
      if (boards.length > 0) {
        // İlk board'u varsayılan olarak yüklüyoruz
        const board = await getBoardById(boards[0].id);
        set({ board, columns: board.columns });
      }
    } catch (err) { console.error("Yükleme hatası:", err); }
  },

  addColumn: async (title: string) => {
    const { board } = get();
    if (!board) return;
    try {
      const newCol = await createColumn(board.id, title);
      set((state) => ({ columns: [...state.columns, { ...newCol, cards: [] }] }));
    } catch (err) { console.error(err); }
  },

  addCard: async (columnId, title) => {
    try {
      const newCard = await createCard(title, columnId);
      set((state) => ({
        columns: state.columns.map(col =>
          col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
        )
      }));
    } catch (err) { console.error(err); }
  },

  moveCard: async (cardId, targetColumnId) => {
    try {
      // Backend'deki PUT /api/Cards/move/{id} ucunu tetikler
      await moveCardApi(cardId, targetColumnId);

      set((state) => {
        let movedCard: Card | undefined;
        // Kartı eski kolondan sil
        const updatedColumns = state.columns.map(col => {
          const card = col.cards.find(c => c.id === cardId);
          if (card) {
            movedCard = { ...card, columnId: targetColumnId };
            return { ...col, cards: col.cards.filter(c => c.id !== cardId) };
          }
          return col;
        });
        // Kartı yeni kolona ekle
        if (movedCard) {
          return {
            columns: updatedColumns.map(col =>
              col.id === targetColumnId 
                ? { ...col, cards: [...col.cards, movedCard!] } 
                : col
            )
          };
        }
        return { columns: updatedColumns };
      });
    } catch (err) { console.error("Taşıma hatası:", err); }
  }
}));