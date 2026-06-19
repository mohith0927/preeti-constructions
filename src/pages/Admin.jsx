import { useEffect, useMemo, useState } from 'react'
import { FiEdit2, FiLogOut, FiPlus, FiRefreshCw, FiSave, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnimatedCounter from '../components/AnimatedCounter'
import {
  createProject,
  deleteProject,
  fetchDashboardStats,
  fetchInquiries,
  fetchProjects,
  getAssetUrl,
  loginAdmin,
  updateProject,
  updateProjectProgress,
  uploadProjectImage,
} from '../services/api'

const projectStatuses = ['Planning', 'Ongoing', 'Completed']
const allFilters = 'All'

const emptyProject = {
  title: '',
  category: '',
  location: '',
  description: '',
  progress: 0,
  image: '',
  status: 'Planning',
}

function Admin() {
  const [admin, setAdmin] = useState(() => JSON.parse(localStorage.getItem('preeti_admin') || 'null'))
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [projectForm, setProjectForm] = useState(emptyProject)
  const [editingId, setEditingId] = useState(null)
  const [projects, setProjects] = useState([])
  const [inquiries, setInquiries] = useState([])
  const [stats, setStats] = useState({
    totalProjects: 0,
    completedProjects: 0,
    ongoingProjects: 0,
    clientCount: 0,
    totalInquiries: 0,
    recentActivity: [],
  })
  const [status, setStatus] = useState('')
  const [projectSearch, setProjectSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState(allFilters)
  const [statusFilter, setStatusFilter] = useState(allFilters)

  const statCards = useMemo(() => [
    { label: 'Total Projects', value: stats.totalProjects },
    { label: 'Completed Projects', value: stats.completedProjects },
    { label: 'Ongoing Projects', value: stats.ongoingProjects },
    { label: 'Client Inquiries', value: stats.totalInquiries ?? stats.clientCount },
  ], [stats])

  const categories = useMemo(() => [
    allFilters,
    ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean))),
  ], [projects])

  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(projectSearch.toLowerCase())
    const matchesCategory = categoryFilter === allFilters || project.category === categoryFilter
    const matchesStatus = statusFilter === allFilters || project.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  }), [categoryFilter, projectSearch, projects, statusFilter])

  async function loadAdminData() {
    if (!localStorage.getItem('preeti_admin_token')) return

    try {
      const [projectData, inquiryData, statsData] = await Promise.all([
        fetchProjects(),
        fetchInquiries(),
        fetchDashboardStats(),
      ])
      setProjects(projectData)
      setInquiries(inquiryData)
      setStats(statsData)
      setStatus('')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to load admin data.')
    }
  }

  useEffect(() => {
    async function loadInitialAdminData() {
      await loadAdminData()
    }

    loadInitialAdminData()
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    setStatus('Signing in...')

    try {
      const data = await loginAdmin(loginForm)
      localStorage.setItem('preeti_admin_token', data.token)
      localStorage.setItem('preeti_admin', JSON.stringify(data.admin))
      setAdmin(data.admin)
      setStatus('')
      await loadAdminData()
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to sign in.')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('preeti_admin_token')
    localStorage.removeItem('preeti_admin')
    setAdmin(null)
    setProjects([])
    setInquiries([])
  }

  const handleProjectChange = (event) => {
    const { name, value } = event.target
    setProjectForm((current) => ({ ...current, [name]: name === 'progress' ? Number(value) : value }))
  }

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    setStatus('Uploading project image...')

    try {
      const image = await uploadProjectImage(file)
      setProjectForm((current) => ({ ...current, image }))
      setStatus('Project image uploaded successfully.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to upload project image.')
    }
  }

  const handleProjectSubmit = async (event) => {
    event.preventDefault()
    setStatus(editingId ? 'Updating project...' : 'Adding project...')

    try {
      if (editingId) {
        await updateProject(editingId, projectForm)
      } else {
        await createProject(projectForm)
      }

      setProjectForm(emptyProject)
      setEditingId(null)
      await loadAdminData()
      setStatus(editingId ? 'Project updated successfully.' : 'Project added successfully.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to save project.')
    }
  }

  const handleEdit = (project) => {
    setEditingId(project.id)
    setProjectForm({
      title: project.title,
      category: project.category,
      location: project.location,
      description: project.description,
      progress: project.progress,
      image: project.image,
      status: project.status,
    })
  }

  const handleProgress = async (project, progress) => {
    try {
      await updateProjectProgress(project.id, Number(progress))
      await loadAdminData()
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to update progress.')
    }
  }

  const handleStatusUpdate = async (project, nextStatus) => {
    try {
      await updateProject(project.id, { ...project, status: nextStatus })
      await loadAdminData()
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to update project status.')
    }
  }

  const handleDelete = async (projectId) => {
    if (!window.confirm('Delete this project?')) return

    try {
      await deleteProject(projectId)
      await loadAdminData()
      setStatus('Project deleted successfully.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to delete project.')
    }
  }

  if (!admin) {
    return (
      <section className="admin-login-section blueprint-bg">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <span className="eyebrow">Admin Login</span>
          <h1>PREETI CONSTRUCTIONS dashboard</h1>
          <label>Email<input name="email" type="email" value={loginForm.email} onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })} required /></label>
          <label>Password<input name="password" type="password" value={loginForm.password} onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })} required /></label>
          {status && <p className="form-status">{status}</p>}
          <button className="btn btn-gold" type="submit">Login</button>
        </form>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero blueprint-bg admin-hero">
        <div className="container admin-hero-inner">
          <div>
            <span className="eyebrow">Admin Dashboard</span>
            <h1>Project command center.</h1>
            <p>Manage project records, progress, images, statuses, and client inquiries from one secure operations workspace.</p>
          </div>
          <div className="admin-action-row">
            <Link className="btn btn-outline" to="/admin/inquiries">Inquiries</Link>
            <button className="btn btn-outline" type="button" onClick={handleLogout}><FiLogOut /> Logout</button>
          </div>
        </div>
      </section>

      <section className="section admin-section">
        <div className="container admin-layout">
          <div className="admin-stat-grid">
            {statCards.map((stat) => (
              <article className="premium-stat-card admin-stat-card" key={stat.label}>
                <span>Live</span>
                <strong><AnimatedCounter value={stat.value} suffix="+" /></strong>
                <p>{stat.label}</p>
              </article>
            ))}
          </div>

          <form className="form-panel admin-project-form" onSubmit={handleProjectSubmit}>
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">{editingId ? 'Edit Project' : 'Add Project'}</span>
                <h2>{editingId ? 'Update project details' : 'Create project record'}</h2>
              </div>
              <button className="btn btn-gold" type="submit">{editingId ? <FiSave /> : <FiPlus />} {editingId ? 'Save Changes' : 'Add Project'}</button>
            </div>
            <div className="form-row">
              <label>Title<input name="title" value={projectForm.title} onChange={handleProjectChange} required /></label>
              <label>Category<input name="category" value={projectForm.category} onChange={handleProjectChange} required /></label>
            </div>
            <div className="form-row">
              <label>Location<input name="location" value={projectForm.location} onChange={handleProjectChange} required /></label>
              <label>Status<select name="status" value={projectForm.status} onChange={handleProjectChange} required>{projectStatuses.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <div className="form-row">
              <label>Progress<input name="progress" type="number" min="0" max="100" value={projectForm.progress} onChange={handleProjectChange} required /></label>
              <label>Image URL<input name="image" value={projectForm.image} onChange={handleProjectChange} required /></label>
            </div>
            <label>Upload Project Image<input type="file" accept="image/*" onChange={handleImageUpload} /></label>
            <label>Description<textarea name="description" rows="4" value={projectForm.description} onChange={handleProjectChange} required /></label>
            {editingId && <button className="text-action" type="button" onClick={() => { setEditingId(null); setProjectForm(emptyProject) }}>Cancel edit</button>}
            {status && <p className="form-status">{status}</p>}
          </form>

          <div className="admin-table-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">Project Operations</span>
                <h2>Managed projects</h2>
              </div>
              <button className="btn btn-gold" type="button" onClick={loadAdminData}><FiRefreshCw /> Refresh</button>
            </div>
            <div className="admin-filter-row">
              <input type="search" placeholder="Search projects by title" value={projectSearch} onChange={(event) => setProjectSearch(event.target.value)} />
              <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                {[allFilters, ...projectStatuses].map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="admin-project-list">
              {filteredProjects.map((project) => (
                <article className="admin-project-row" key={project.id}>
                  <img src={getAssetUrl(project.image)} alt={project.title} />
                  <div>
                    <strong>{project.title}</strong>
                    <span>{project.category} / {project.location}</span>
                    <input type="range" min="0" max="100" value={project.progress} onChange={(event) => handleProgress(project, event.target.value)} />
                  </div>
                  <b>{project.progress}%</b>
                  <select value={project.status} onChange={(event) => handleStatusUpdate(project, event.target.value)}>
                    {projectStatuses.map((item) => <option key={item}>{item}</option>)}
                  </select>
                  <button type="button" onClick={() => handleEdit(project)} aria-label="Edit project"><FiEdit2 /></button>
                  <button type="button" onClick={() => handleDelete(project.id)} aria-label="Delete project"><FiTrash2 /></button>
                </article>
              ))}
            </div>
          </div>

          <div className="admin-table-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">Recent Activity</span>
                <h2>Latest project and inquiry updates</h2>
              </div>
            </div>
            <div className="recent-activity-list">
              {(stats.recentActivity || []).map((activity) => (
                <article className="recent-activity-item" key={`${activity.type}-${activity.title}-${activity.created_at}`}>
                  <span>{activity.type}</span>
                  <strong>{activity.title}</strong>
                  <small>{activity.status} / {new Date(activity.created_at).toLocaleString()}</small>
                </article>
              ))}
            </div>
          </div>

          <div className="admin-table-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">Client Inquiry Management</span>
                <h2>Website inquiries</h2>
              </div>
            </div>
            <div className="inquiry-admin-grid">
              {inquiries.map((inquiry) => (
                <article className="inquiry-admin-card" key={inquiry.id}>
                  <span>{inquiry.source}</span>
                  <h3>{inquiry.name}</h3>
                  <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                  {inquiry.phone && <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>}
                  <p>{inquiry.message}</p>
                  <small>{new Date(inquiry.created_at).toLocaleString()}</small>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Admin
