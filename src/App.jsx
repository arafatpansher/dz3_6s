import { useState } from "react";
import { Container, ButtonGroup, Button } from "react-bootstrap";
import {
  TextField,
  Checkbox,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

export default function App() {
  const [todos, setTodos] = useState([
  ]);

  const [value, setValue] = useState("");
  const [filter, setFilter] = useState("all");

  const doneCount = todos.filter((t) => t.done).length;

  const addTodo = () => {
    if (!value.trim()) return;
    setTodos([...todos, { id: Date.now(), text: value, done: false }]);
    setValue("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  return (
    <Container style={{ maxWidth: 600, marginTop: 40 }}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Ant Design Todo App</Typography>
        <Typography color="gray">
          {doneCount}/{todos.length} done
        </Typography>
      </Box>

      <Box display="flex" gap={1} mb={2}>
        <TextField
          fullWidth
          placeholder="Что нужно сделать?"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <IconButton color="primary" onClick={addTodo}>
          <AddIcon />
        </IconButton>
      </Box>

      <ButtonGroup className="mb-3">
        <Button
          variant={filter === "all" ? "primary" : "outline-primary"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "active" ? "primary" : "outline-primary"}
          onClick={() => setFilter("active")}
        >
          Active
        </Button>
        <Button
          variant={filter === "done" ? "primary" : "outline-primary"}
          onClick={() => setFilter("done")}
        >
          Done
        </Button>
      </ButtonGroup>

      {filteredTodos.map((todo) => (
        <Box
          key={todo.id}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          borderBottom="1px solid #eee"
          py={1}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <Checkbox
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />
            <Typography
              sx={{
                textDecoration: todo.done ? "line-through" : "none",
                color: todo.done ? "gray" : "black",
              }}
            >
              {todo.text}
            </Typography>
          </Box>

          <Box>
            <IconButton>
              <EditOutlinedIcon />
            </IconButton>
            <IconButton color="error" onClick={() => deleteTodo(todo.id)}>
              <DeleteOutlineIcon />
            </IconButton>
          </Box>
        </Box>
      ))}
    </Container>
  );
}
