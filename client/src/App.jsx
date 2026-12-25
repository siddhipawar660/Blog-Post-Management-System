
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/posts";
const AUTH_API = "http://localhost:5000/api/auth";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [isRegister, setIsRegister] = useState(false);
  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // LOGIN / REGISTER
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const endpoint = isRegister ? "register" : "login";

      const res = await fetch(`${AUTH_API}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(authData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (isRegister) {
        setSuccess("Registration successful! Please login.");
        setIsRegister(false);
        setAuthData({
          name: "",
          email: authData.email,
          password: "",
        });
      } else {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setToken(data.token);
        setUser(data.user);
        setAuthData({ name: "", email: "", password: "" });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // GET ALL POSTS
  const fetchPosts = async () => {
    try {
      setError("");

      const res = await fetch(API);

      if (!res.ok) {
        throw new Error("Unable to fetch posts");
      }

      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (token) {
      fetchPosts();
    }
  }, [token]);

  // ADD OR UPDATE POST
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = editId ? `${API}/${editId}` : API;
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content, author }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setTitle("");
      setContent("");
      setAuthor("");
      setEditId(null);

      await fetchPosts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // EDIT POST
  const handleEdit = (post) => {
    setTitle(post.title || "");
    setContent(post.content || "");
    setAuthor(post.author || "");
    setEditId(post._id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE POST
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Delete failed");
      }

      await fetchPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setTitle("");
    setContent("");
    setAuthor("");
    setEditId(null);
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);
    setPosts([]);
    setError("");
    setSuccess("");
  };

  // LOGIN / REGISTER PAGE
  if (!token) {
    return (
      <div className="app">
        <header className="header">
          <h1>📝 Blog Manager</h1>
          <p>Manage your stories in one place</p>
        </header>

        <main className="container">
          <section className="form-card">
            <h2>
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>

            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}

            <form onSubmit={handleAuth}>
              {isRegister && (
                <>
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={authData.name}
                    onChange={(e) =>
                      setAuthData({
                        ...authData,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </>
              )}

              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={authData.email}
                onChange={(e) =>
                  setAuthData({
                    ...authData,
                    email: e.target.value,
                  })
                }
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={authData.password}
                onChange={(e) =>
                  setAuthData({
                    ...authData,
                    password: e.target.value,
                  })
                }
                minLength="6"
                required
              />

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                  ? "Register"
                  : "Login"}
              </button>
            </form>

            <p style={{ textAlign: "center", marginTop: "20px" }}>
              {isRegister
                ? "Already have an account? "
                : "Don't have an account? "}

              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                  setSuccess("");
                }}
              >
                {isRegister ? "Login" : "Register"}
              </button>
            </p>
          </section>
        </main>
      </div>
    );
  }

  // BLOG DASHBOARD
  return (
    <div className="app">
      <header className="header">
        <h1>📝 Blog Manager</h1>
        <p>Manage your stories in one place</p>
        <p>Welcome, {user?.name || "User"}!</p>

        <button
          type="button"
          onClick={handleLogout}
          className="cancel-btn"
        >
          Logout
        </button>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>
            {editId ? "✏️ Edit Blog" : "➕ Create New Blog"}
          </h2>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <label>Blog Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              required
            />

            <label>Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Enter author name"
              required
            />

            <label>Blog Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your blog here..."
              rows="5"
              required
            />

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : editId
                ? "Update Blog"
                : "Publish Blog"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={cancelEdit}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        <section className="posts-section">
          <h2>📚 All Blog Posts ({posts.length})</h2>

          {posts.length === 0 ? (
            <p className="empty">
              No blogs found. Create your first blog!
            </p>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <article className="post-card" key={post._id}>
                  <h3>{post.title}</h3>

                  <p className="author">By {post.author}</p>

                  <p className="content">{post.content}</p>

                  <div className="actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(post)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(post._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

