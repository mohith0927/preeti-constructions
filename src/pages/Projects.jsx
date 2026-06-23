import { useEffect, useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import { fetchProjects } from '../services/api'

const filters = ['All', 'Infrastructure', 'Civil Construction', 'Mechanical Works', 'Government Projects']

const sampleProjects = [
  {
    _id: 'sample-1',
    title: 'Gajwel Canal Development',
    location: 'Gajwel, Telangana',
    category: 'Infrastructure',
    status: 'Completed',
    duration: '18 Months',
    progress: 100,
    projectValue: '₹12 Crore',
    client: 'Telangana Irrigation Department',
    summary: 'Large-scale canal development project including excavation, concrete lining, site preparation, and quality-controlled water infrastructure delivery for dependable regional irrigation.',
    image: '/canal_project.png',
  },
  {
    _id: 'sample-2',
    title: 'Residential Building Construction',
    location: 'Hyderabad, Telangana',
    category: 'Civil Construction',
    status: 'Ongoing',
    duration: '10 Months',
    progress: 72,
    projectValue: '₹3.5 Crore',
    client: 'Preeti Constructions Private Client',
    summary: 'Multi-story residential building with modern structural design, reinforced concrete framework, safety supervision, and milestone-based delivery execution.',
    image: '/residential_building.png',
  },
  {
    _id: 'sample-3',
    title: 'Industrial Mechanical Facility',
    location: 'Medchal, Telangana',
    category: 'Mechanical Works',
    status: 'In Progress',
    duration: '14 Months',
    progress: 58,
    projectValue: '₹8 Crore',
    client: 'Industrial Development Corporation',
    summary: 'Industrial facility build-out with heavy mechanical equipment installation, piping systems, commissioning support, and comprehensive project documentation.',
    image: '/industrial_facility.png',
  },
  {
    _id: 'sample-4',
    title: 'Government Road Expansion Project',
    location: 'Warangal, Telangana',
    category: 'Government Projects',
    status: 'Completed',
    duration: '24 Months',
    progress: 100,
    projectValue: '₹20 Crore',
    client: 'Roads & Buildings Department',
    summary: 'Major highway expansion project covering multi-lane road construction, asphalt paving, drainage infrastructure, and safety-compliant delivery for public infrastructure.',
    image: '/road_expansion.png',
  },
]

function Projects() {
  const [active, setActive] = useState('All')
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('Loading projects...')

  useEffect(() => {
    async function loadProjects() {
      try {
        const projectData = await fetchProjects()
        if (projectData && projectData.length > 0) {
          setProjects(projectData)
        } else {
          setProjects(sampleProjects)
        }
        setStatus('')
      } catch (error) {
        console.error('Unable to load projects:', error)
        setProjects(sampleProjects)
        setStatus('')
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
            {visibleProjects.map((project, index) => <ProjectCard project={project} index={index} key={project._id || project.title} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects
