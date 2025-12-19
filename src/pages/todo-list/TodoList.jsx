import { useState, useEffect, useMemo } from "react";
import { Button, Container, TextField, Typography, List, Stack, CircularProgress, Box } from "@mui/material";
import TodoItem from "./TodoItem";
import { useTodoStore } from "../../store/useTodoStore";

function TodoList() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  const todos = useTodoStore((s) => s.todos);
  const fetchTodos = useTodoStore((s) => s.fetchTodos);
  const addTodo = useTodoStore((s) => s.addTodo);
  const isLoading = useTodoStore((s) => s.isLoading);

  const currentPage = useTodoStore((s) => s.currentPage);
  const pageSize = useTodoStore((s) => s.pageSize);
  const nextPage = useTodoStore((s) => s.nextPage);
  const prevPage = useTodoStore((s) => s.prevPage);
  const setPage = useTodoStore((s) => s.setPage);

  useEffect(() => {
    if (todos.length === 0) fetchTodos();
  }, [fetchTodos, todos.length]);

  const filteredTodos = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return todos;
    return todos.filter((t) => (t.text || "").toLowerCase().includes(q));
  }, [todos, search]);

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / pageSize));

  useEffect(() => {
    setPage(1);
  }, [search, setPage]);

  const paginatedTodos = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTodos.slice(start, start + pageSize);
  }, [filteredTodos, currentPage, pageSize]);

  const handleAdd = () => {
    if (text.trim()) {
      addTodo(text.trim());
      setText("");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Todo List
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          fullWidth
          label="New task"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </Stack>

      <TextField
        fullWidth
        label="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <List>
            {paginatedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </List>

          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
            <Button variant="outlined" disabled={currentPage === 1} onClick={prevPage}>
              Prev
            </Button>

            <Typography sx={{ alignSelf: "center" }}>
              {currentPage} / {totalPages}
            </Typography>

            <Button
              variant="outlined"
              disabled={currentPage === totalPages}
              onClick={nextPage}
            >
              Next
            </Button>
          </Stack>
        </>
      )}
    </Container>
  );
}

export default TodoList;
