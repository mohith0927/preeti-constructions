import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiActivity,
  FiCheckCircle,
  FiEdit2,
  FiFolder,
  FiInbox,
  FiPlus,
  FiRefreshCw,
  FiSave,
  FiSearch,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import AdminLayout from '../components/AdminLayout'
import AnimatedCounter from '../components/AnimatedCounter'
import Spinner from '../components/Spinner'
import {
  createProject,
  deleteInquiry,
  deleteProject,
  fetchDashboardStats,
  fetchInquiries,
  fetchProjects,
  getAssetUrl,
  loginAdmin,
  updateInquiryStatus,
  updateProject,
  updateProjectProgress,
  uploadProjectImage,
} from '../services/api'

const projectStatuses = ['Planning', 'Execution', 'Completed', 'Delayed']
const allFilters = 'All'
const statusColors = {
  Planning: '#f2b84b',
  Execution: '#2f80ed',
  Ongoing: '#2f80ed',
  Completed: '#3f8f55',
  Delayed: '#d94a3a',
}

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
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [projectSearch, setProjectSearch] = useState('')
  const [inquirySearch, setInquirySearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState(allFilters)
  const [statusFilter, setStatusFilter] = useState(allFilters)

  const statCards = useMemo(() => [
    { label: 'Total Projects', value: stats.totalProjects, icon: <FiFolder /> },
    { label: 'Completed Projects', value: stats.completedProjects, icon: <FiCheckCircle /> },
    { label: 'Ongoing Projects', value: stats.ongoingProjects, icon: <FiActivity /> },
    { label: 'Client Inquiries', value: stats.totalInquiries ?? stats.clientCount, icon: <FiInbox /> },
  ], [stats])

  const categories = useMemo(() => [
    allFilters,
    ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean))),
  ], [projects])

  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(projectSearch.toLowerCase())
    const matchesCategory = categoryFilter === allFilters || project.category === categoryFilter
    const normalizedStatus = normalizeProjectStatus(project.status)
    const matchesStatus = statusFilter === allFilters || normalizedStatus === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  }), [categoryFilter, projectSearch, projects, statusFilter])

  const projectStatusChart = useMemo(() => {
    const counts = { Planning: 0, Execution: 0, Completed: 0, Delayed: 0 }

    projects.forEach((project) => {
      const statusName = normalizeProjectStatus(project.status)
      if (counts[statusName] !== undefined) counts[statusName] += 1
    })

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      fill: statusColors[name],
    }))
  }, [projects])

  const filteredInquiries = useMemo(() => {
    const query = inquirySearch.trim().toLowerCase()
    if (!query) return inquiries

    return inquiries.filter((inquiry) => [
      inquiry.name,
      inquiry.email,
      inquiry.phone,
    ].some((value) => String(value || '').toLowerCase().includes(query)))
  }, [inquiries, inquirySearch])

  async function loadAdminData(showLoader = false) {
    if (!localStorage.getItem('preeti_admin_token')) return
    if (showLoader) setIsLoading(true)

    try {
      const [projectData, inquiryData, statsData] = await Promise.all([
        fetchProjects(),
        fetchInquiries(),
        fetchDashboardStats(),
      ])
      setProjects(projectData)
      setInquiries(inquiryData)
      setStats(statsData)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load admin data.')
    } finally {
      if (showLoader) setIsLoading(false)
    }
  }

  useEffect(() => {
    async function loadInitialAdminData() {
      await loadAdminData(true)
    }

    if (admin) {
      loadInitialAdminData()
    }
  }, [admin])

  const handleLogin = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      const data = await loginAdmin(loginForm)
      localStorage.setItem('preeti_admin_token', data.token)
      localStorage.setItem('preeti_admin', JSON.stringify(data.admin))
      setAdmin(data.admin)
      toast.success('Signed in successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to sign in.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('preeti_admin_token')
    localStorage.removeItem('preeti_admin')
    setAdmin(null)
    setProjects([])
    setInquiries([])
    toast.success('Logged out.')
  }

  const handleProjectChange = (event) => {
    const { name, value } = event.target
    setProjectForm((current) => ({ ...current, [name]: name === 'progress' ? Number(value) : value }))
  }

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const loadingToast = toast.loading('Uploading project image...')

    try {
      const image = await uploadProjectImage(file)
      setProjectForm((current) => ({ ...current, image }))
      toast.success('Image uploaded successfully.', { id: loadingToast })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to upload project image.', { id: loadingToast })
    }
  }

  const handleProjectSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      if (editingId) {
        await updateProject(editingId, projectForm)
        toast.success('Project updated successfully.')
      } else {
        await createProject(projectForm)
        toast.success('Project added successfully.')
      }

      setProjectForm(emptyProject)
      setEditingId(null)
      setIsModalOpen(false)
      await loadAdminData()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save project.')
    } finally {
      setIsSubmitting(false)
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
      status: normalizeProjectStatus(project.status),
    })
    setIsModalOpen(true)
  }

  const handleProgress = async (project, progress) => {
    try {
      await updateProjectProgress(project.id, Number(progress))
      await loadAdminData()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update progress.')
    }
  }

  const handleStatusUpdate = async (project, nextStatus) => {
    try {
      await updateProject(project.id, { ...project, status: nextStatus })
      await loadAdminData()
      toast.success('Project status updated.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update project status.')
    }
  }

  const handleDelete = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return

    try {
      await deleteProject(projectId)
      await loadAdminData()
      toast.success('Project deleted successfully.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete project.')
    }
  }

  const handleInquiryStatus = async (inquiryId, nextStatus) => {
    try {
      await updateInquiryStatus(inquiryId, nextStatus)
      await loadAdminData()
      toast.success(`Inquiry marked as ${nextStatus}.`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update inquiry status.')
    }
  }

  const handleInquiryDelete = async (inquiryId) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return

    try {
      await deleteInquiry(inquiryId)
      await loadAdminData()
      toast.success('Inquiry deleted successfully.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete inquiry.')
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
          <button className="btn btn-gold" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner /> : 'Login'}
          </button>
        </form>
      </section>
    )
  }

  if (isLoading) {
    return (
      <AdminLayout admin={admin} onLogout={handleLogout}>
        <div className="admin-loading-state">
          <Spinner />
          <p>Loading dashboard data...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout admin={admin} onLogout={handleLogout}>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard Overview</h1>
          <p className="admin-page-subtitle">Welcome back, {admin.name}. Here's what's happening with your projects today.</p>
        </div>
        <button className="btn btn-gold" onClick={() => { setEditingId(null); setProjectForm(emptyProject); setIsModalOpen(true); }}>
          <FiPlus /> Add Project
        </button>
      </div>

      <div className="admin-stat-grid">
        {statCards.map((stat) => (
          <article className="admin-stat-card" key={stat.label}>
            <div className="admin-stat-icon">
              {stat.icon}
            </div>
            <div className="admin-stat-content">
              <span>{stat.label}</span>
              <strong><AnimatedCounter value={stat.value} suffix={stat.label === 'Client Inquiries' ? '' : '+'} /></strong>
            </div>
          </article>
        ))}
      </div>

      <div className="admin-grid-layout" id="analytics">
        <div className="admin-table-panel admin-chart-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Projects by Status</h2>
              <p>Distribution of all current projects</p>
            </div>
          </div>
          <div className="status-chart-wrap">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={projectStatusChart} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 13 }} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 13 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(198, 95, 44, 0.04)' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="value" name="Project Count" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {projectStatusChart.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-table-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest project and inquiry updates</p>
            </div>
          </div>
          <div className="recent-activity-list">
            {(stats.recentActivity || []).length === 0 ? (
              <p className="admin-empty-state">No recent activity.</p>
            ) : (
              (stats.recentActivity || []).map((activity) => (
                <article className="recent-activity-item" key={`${activity.type}-${activity.title}-${activity.created_at}`}>
                  <div className="activity-icon-wrapper">
                    {activity.type === 'Project' ? <FiActivity /> : <FiInbox />}
                  </div>
                  <div className="activity-details">
                    <strong>{activity.title}</strong>
                    <span>{activity.type} • {activity.status}</span>
                  </div>
                  <div className="activity-time">
                    <small>{new Date(activity.created_at).toLocaleDateString()}</small>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="admin-table-panel" id="projects">
        <div className="admin-panel-heading">
          <div>
            <h2>Managed Projects</h2>
            <p>View, edit, and update project progress</p>
          </div>
          <button className="btn btn-outline admin-refresh-btn" type="button" onClick={() => loadAdminData(true)}>
            <FiRefreshCw /> Refresh
          </button>
        </div>

        <div className="admin-filter-row">
          <div className="admin-search-box">
            <FiSearch />
            <input type="search" placeholder="Search projects by title..." value={projectSearch} onChange={(event) => setProjectSearch(event.target.value)} />
          </div>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="admin-select">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="admin-select">
            {[allFilters, ...projectStatuses].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <div className="admin-project-grid">
          {filteredProjects.length === 0 ? (
            <p className="admin-empty-state">No projects found matching your criteria.</p>
          ) : (
            filteredProjects.map((project) => (
              <article className="admin-project-card" key={project.id}>
                <div className="admin-project-image">
                  <img src={getAssetUrl(project.image)} alt={project.title} />
                  <span className={`admin-status-badge badge-${normalizeProjectStatus(project.status).toLowerCase()}`}>
                    {normalizeProjectStatus(project.status)}
                  </span>
                </div>
                <div className="admin-project-info">
                  <h3>{project.title}</h3>
                  <p className="admin-project-meta">{project.category} • {project.location}</p>

                  <div className="admin-project-progress">
                    <div className="progress-header">
                      <span>Progress</span>
                      <strong>{project.progress}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={project.progress}
                      onChange={(event) => handleProgress(project, event.target.value)}
                    />
                  </div>

                  <div className="admin-project-actions">
                    <select
                      value={normalizeProjectStatus(project.status)}
                      onChange={(event) => handleStatusUpdate(project, event.target.value)}
                      className="admin-select-sm"
                    >
                      {projectStatuses.map((item) => <option key={item}>{item}</option>)}
                    </select>
                    <div className="action-buttons">
                      <button type="button" onClick={() => handleEdit(project)} aria-label="Edit project" title="Edit"><FiEdit2 /></button>
                      <button type="button" className="btn-danger-icon" onClick={() => handleDelete(project.id)} aria-label="Delete project" title="Delete"><FiTrash2 /></button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* Project Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <button
              className="admin-modal-close"
              onClick={() => { setIsModalOpen(false); setEditingId(null); setProjectForm(emptyProject); }}
            >
              <FiX />
            </button>

            <form className="admin-modal-form" onSubmit={handleProjectSubmit}>
              <div className="admin-modal-header">
                <h2>{editingId ? 'Edit Project' : 'Add New Project'}</h2>
                <p>{editingId ? 'Update project details and status.' : 'Create a new project record.'}</p>
              </div>

              <div className="form-row">
                <label>Title<input name="title" value={projectForm.title} onChange={handleProjectChange} required /></label>
                <label>Category<input name="category" value={projectForm.category} onChange={handleProjectChange} required /></label>
              </div>
              <div className="form-row">
                <label>Location<input name="location" value={projectForm.location} onChange={handleProjectChange} required /></label>
                <label>Status
                  <select name="status" value={projectForm.status} onChange={handleProjectChange} required>
                    {projectStatuses.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>Progress (%)<input name="progress" type="number" min="0" max="100" value={projectForm.progress} onChange={handleProjectChange} required /></label>
                <label>Image URL (or Upload)<input name="image" value={projectForm.image} onChange={handleProjectChange} required /></label>
              </div>
              <label>Upload Project Image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="file-input" />
              </label>
              <label>Description
                <textarea name="description" rows="4" value={projectForm.description} onChange={handleProjectChange} required />
              </label>

              <div className="admin-modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => { setIsModalOpen(false); setEditingId(null); setProjectForm(emptyProject); }}>
                  Cancel
                </button>
                <button className="btn btn-gold" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <Spinner /> : <><FiSave /> {editingId ? 'Save Changes' : 'Create Project'}</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

function normalizeProjectStatus(status) {
  return status === 'Ongoing' ? 'Execution' : status || 'Planning'
}

/* FiFolder imported above to fix icon missing */
export default Admin
