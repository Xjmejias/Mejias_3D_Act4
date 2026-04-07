import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/posts";

function ApiPractice() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [ form, setForm ] = useState({ title: "", body: "" });
    const [ editingId, setEditingId ] = useState(null);

    useEffect(() => {
        document.title = "API Functionality";
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API);
            setPosts(response.data);
        } catch (err) {
            setError("Failed to fetch data");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const res = await axios.post(API, form);
            setPosts([res.data, ...posts]);
            setForm({ title: "", body: "" });
        } catch  {
            setError("Submit Failed");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        try {
            setLoading(true);
            const res = await axios.put(`${API}/${editingId}`, form);
            setPosts(posts.map(post => post.id === editingId ? res.data : post));
            setEditingId(null);
            setForm({ title: "", body: "" });
        } catch {
            setError("Update Failed");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            setLoading(true);
            await axios.delete(`${API}/${id}`);
            setPosts(posts.filter(post => post.id !== id));
        } catch {
            setError("Delete Failed");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (post) => {
        setForm({ title: post.title, body: post.body });
        setEditingId(post.id);
    };

    return (
        <div>
            <h1>API Practice</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <input type="text" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <input type="text" placeholder="Body" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} />
            <button onClick={editingId ? handleUpdate : handleSubmit}>{editingId ? "Update" : "Submit"}</button>

            <table border="1">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Body</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map(post => (
                        <tr key={post.id}>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>
                                <button onClick={() => handleEdit(post)}>Edit</button>
                                <button onClick={() => handleDelete(post.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ApiPractice;