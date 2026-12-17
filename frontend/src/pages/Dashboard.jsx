import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');

  const loadData = async () => {
    const [pRes, tRes] = await Promise.all([
      api.get('/projects'),
      api.get('/tasks', { params: { status: filterStatus || undefined, search: search || undefined } }),
    ]);
    setProjects(pRes.data);
    setTasks(tRes.data);
    if (!projectId && pRes.data.length) setProjectId(pRes.data[0]._id);
  };

  useEffect(() => {
    loadData();
  }, [filterStatus, search]);

  const addProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    const { data } = await api.post('/projects', { name: projectName });
    setProjectName('');
    setProjectId(data._id);
    loadData();
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !projectId) return;
    await api.post('/tasks', { title, project: projectId, priority });
    setTitle('');
    loadData();
  };

  const updateStatus = async (id, status) => {
    await api.put(`/tasks/${id}`, { status });
    loadData();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadData();
  };

  const deleteProject = async (id) => {
    await api.delete(`/projects/${id}`);
    loadData();
  };

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === 'Todo').length,
    progress: tasks.filter((t) => t.status === 'In Progress').length,
    done: tasks.filter((t) => t.status === 'Completed').length,
  };

  return (
    <div className="container">
      <header className="topbar">
        <h2>DevTrack</h2>
        <div>
          <span>Hi, {user?.name}</span>
          <button onClick={logout} className="btn-outline">Logout</button>
        </div>
      </header>

      <div className="stats">
        <div className="card"><strong>{stats.total}</strong><span>Total</span></div>
        <div className="card"><strong>{stats.todo}</strong><span>Todo</span></div>
        <div className="card"><strong>{stats.progress}</strong><span>In Progress</span></div>
        <div className="card"><strong>{stats.done}</strong><span>Completed</span></div>
      </div>

      <section className="card">
        <h3>Projects</h3>
        <form onSubmit={addProject} className="row">
          <input
            placeholder="New project name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <button type="submit" className="btn-primary">Add</button>
        </form>
        <div className="chips">
          {projects.map((p) => (
            <span key={p._id} className="chip">
              {p.name}
              <button onClick={() => deleteProject(p._id)}>×</button>
            </span>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Tasks</h3>
        <form onSubmit={addTask} className="row">
          <input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
            <option value="">Select project</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>{p.name}</option>
            ))}
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button type="submit" className="btn-primary">Add Task</button>
        </form>

        <div className="row filter-row">
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option>Todo</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t._id} className="task-item">
              <div>
                <strong>{t.title}</strong>
                <small>{t.project?.name} • {t.priority}</small>
              </div>
              <div className="task-actions">
                <select value={t.status} onChange={(e) => updateStatus(t._id, e.target.value)}>
                  <option>Todo</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <button onClick={() => deleteTask(t._id)} className="btn-danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}