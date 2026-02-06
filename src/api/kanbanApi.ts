const API_URL = "http://localhost:5000/api";

// ===== TYPES =====
export interface Board {
  id: string;
  name: string;
  columns: Column[];
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export interface Card {
  id: string;
  title: string;
  columnId: string;
}

// ===== BOARDS =====
export const getBoards = async (): Promise<Board[]> => {
  const res = await fetch(`${API_URL}/Boards`);
  if (!res.ok) throw new Error("Boards alınamadı");
  return res.json();
};

export const getBoardById = async (id: string): Promise<Board> => {
  const res = await fetch(`${API_URL}/Boards/${id}`);
  if (!res.ok) throw new Error("Board alınamadı");
  return res.json();
};

// ===== CARDS =====
export const createCard = async (
  title: string,
  columnId: string
): Promise<Card> => {
  const res = await fetch(`${API_URL}/Cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, columnId }),
  });

  if (!res.ok) throw new Error("Card eklenemedi");
  return res.json();
};

export const moveCardApi = async (
  cardId: string,
  targetColumnId: string
) => {
  const res = await fetch(`${API_URL}/Cards/move/${cardId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ targetColumnId }),
  });

  if (!res.ok) throw new Error("Card taşınamadı");
};
// Diğer exportların yanına ekle
export const createColumn = async (boardId: string, title: string): Promise<Column> => {
  const res = await fetch(`${API_URL}/Columns`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ boardId, title }),
  });
  if (!res.ok) throw new Error("Kolon oluşturulamadı");
  return res.json();
};