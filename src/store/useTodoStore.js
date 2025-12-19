import { create } from "zustand";

export const useTodoStore = create((set) => ({
  todos: [],
  isLoading: false,
  error: null,

  currentPage: 1,
  pageSize: 15,

  setPage: (page) => set({ currentPage: page }),
  nextPage: () => set((s) => ({ currentPage: s.currentPage + 1 })),
  prevPage: () => set((s) => ({ currentPage: Math.max(1, s.currentPage - 1) })),

  fetchTodos: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("https://dummyjson.com/todos?limit=100");
      const data = await res.json();

      const formatted = (data.todos || []).map((item) => ({
        id: item.id,
        text: item.todo,
        completed: item.completed,
      }));

      set({ todos: formatted, isLoading: false });
    } catch (e) {
      set({ error: e.message || "Fetch error", isLoading: false });
    }
  },

  addTodo: (text) =>
    set((state) => ({
      todos: [{ id: Date.now(), text, completed: false }, ...state.todos],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
}));
