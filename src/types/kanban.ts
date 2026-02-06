export interface Task {
  id: string;
  title: string;
  status: 'todo' | 'inProgress' | 'done';
}

export interface KanbanState {
  columns: {
    todo: Task[];
    inProgress: Task[];
    done: Task[];
  };
  setColumnData: (columnId: keyof KanbanState['columns'], newData: Task[]) => void;
  addTask: (columnId: keyof KanbanState['columns'], title: string) => void;
  // Bu fonksiyonu backend'den veri geldiğinde tüm listeyi güncellemek için kullanacağız
  setAllTasks: (tasks: Task[]) => void;
}