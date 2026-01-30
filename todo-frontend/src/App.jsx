import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [message, setMessage] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get(`${API_URL}/todos`);
    setTodos(Object.values(res.data));
  };

  const addTodo = async () => {
    if (!title.trim()) return;

    await axios.post(`${API_URL}/todos`, { title });
    setTitle("");

    setMessage("✅ Todo added successfully");
    setTimeout(() => setMessage(""), 2000);

    if (showAll) fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/todos/${id}`);
    fetchTodos();
  };

  const deleteAllTodos = async () => {
    const confirm = window.confirm(
      "Are you sure you want to delete ALL todos?"
    );
    if (!confirm) return;

    await axios.delete(`${API_URL}/todos`);
    setTodos([]);
    setSearchResult(null);

    setMessage("🗑️ All todos deleted");
    setTimeout(() => setMessage(""), 2000);
  };

  const searchTodoById = async () => {
    if (!searchId) return;
    try {
      const res = await axios.get(`${API_URL}/todos/${searchId}`);
      setSearchResult(res.data);
    } catch {
      setSearchResult({ error: "Todo not found" });
    }
  };

  useEffect(() => {
    if (showAll) fetchTodos();
  }, [showAll]);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* MESSAGE */}
        {message && <div style={styles.toast}>{message}</div>}

        {/* MAIN PANEL */}
        <div style={styles.panel}>
          <h1 style={styles.heading}>📝 Todo App</h1>

          {/* ADD TODO */}
          <div style={styles.inputRow}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a new task..."
              style={styles.input}
            />
            <button onClick={addTodo} style={styles.addBtn}>
              Add
            </button>
          </div>

          {/* VIEW ALL */}
          <button onClick={() => setShowAll(!showAll)} style={styles.viewBtn}>
            {showAll ? "Hide All Tasks" : "View All Tasks"}
          </button>

          {/* ALL TASKS SECTION */}
          {showAll && (
            <>
              {/* SEARCH */}
              <div style={styles.searchRow}>
                <input
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Search by ID"
                  style={styles.input}
                />
                <button onClick={searchTodoById} style={styles.searchBtn}>
                  Search
                </button>
              </div>

              {searchResult && (
                <div style={styles.searchResult}>
                  {searchResult.error ? (
                    searchResult.error
                  ) : (
                    <>
                      <strong>ID:</strong> {searchResult.id} |{" "}
                      <strong>Task:</strong> {searchResult.task}
                    </>
                  )}
                </div>
              )}

              {/* DELETE ALL */}
              {todos.length > 0 && (
                <button
                  onClick={deleteAllTodos}
                  style={styles.deleteAllBtn}
                >
                  Delete All Tasks
                </button>
              )}

              {/* TASK GRID */}
              <div style={styles.grid}>
                {todos.map((todo) => (
                  <div key={todo.id} style={styles.todoCard}>
                    <span>
                      <strong>#{todo.id}</strong> — {todo.task}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      style={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px",
    fontFamily: "Segoe UI, sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "1200px",
  },
  toast: {
    background: "#2e7d32",
    color: "white",
    padding: "14px",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  panel: {
    background: "#111",
    borderRadius: "18px",
    padding: "40px",
    boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
    color: "white",
  },
  heading: {
    fontSize: "34px",
    marginBottom: "30px",
    textAlign: "center",
  },
  inputRow: {
    display: "flex",
    gap: "14px",
    marginBottom: "20px",
  },
  searchRow: {
    display: "flex",
    gap: "14px",
    marginTop: "30px",
  },
  input: {
    flex: 1,
    padding: "14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },
  addBtn: {
    padding: "14px 24px",
    borderRadius: "10px",
    border: "none",
    background: "#4caf50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  viewBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#2196f3",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  searchBtn: {
    padding: "14px 24px",
    borderRadius: "10px",
    border: "none",
    background: "#ff9800",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  deleteAllBtn: {
    marginTop: "20px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#d32f2f",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    width: "100%",
  },
  searchResult: {
    background: "#1f1f1f",
    padding: "14px",
    borderRadius: "10px",
    marginTop: "20px",
  },
  grid: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  todoCard: {
    background: "#1f1f1f",
    padding: "18px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "16px",
  },
  deleteBtn: {
    background: "#ff4d4d",
    border: "none",
    color: "white",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default App;
