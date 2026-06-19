import { useEffect, useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import { fetchProjects } from '../services/api'

const filters = ['All', 'Infrastructure', 'Civil Construction', 'Mechanical Works', 'Government Projects']

function Projects() {
  const [active, setActive] = useState('All')
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('Loading projects...')

  useEffect(() => {
    async function loadProjects() {
      try {
        const projectData = await fetchProjects()
        setProjects(projectData)
        setStatus('')
      } catch (error) {
        console.error('Unable to load projects:', error)
        setStatus('Unable to load projects from the backend.')
      }
    }

    loadProjects()
  }, [])

  const visibleProjects = useMemo(
    () => active === 'All' ? projects : projects.filter((project) => project.category === active),
    [active, projects],
  )

  return (
    <>
      <section className="page-hero blueprint-bg">
        <div className="container">
          <span className="eyebrow">Projects</span>
          <h1>Infrastructure and construction work organized for confident review.</h1>
          <p>Filter project categories, review status badges, and understand progress across civil, mechanical, and government project work.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Gallery" title="Project portfolio" text="Each entry highlights execution context, location, progress, and delivery status." />
          <div className="filter-bar">
            {filters.map((filter) => (
              <button className={active === filter ? 'active' : ''} type="button" key={filter} onClick={() => setActive(filter)}>
                {filter}
              </button>
            ))}
          </div>
          {status && <p className="section-status">{status}</p>}
          <div className="project-grid">
            {visibleProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects
