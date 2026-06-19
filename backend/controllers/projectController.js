import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  updateProject,
  updateProjectProgress,
} from '../models/projectModel.js'

function normalizeProjectPayload(body) {
const progress = Number(body.progress ?? 0)

  return {
    title: body.title?.trim(),
    category: body.category?.trim(),
    location: body.location?.trim(),
    description: body.description?.trim(),
    progress: Number.isFinite(progress) ? Math.min(100, Math.max(0, progress)) : 0,
    image: body.image?.trim(),
    status: body.status?.trim() || 'Planning',
  }
}

export function uploadProjectPhoto(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'Project image file is required.' })
  }

  res.status(201).json({
    image: `/uploads/projects/${req.file.filename}`,
  })
}

function validateProject(project) {
  const required = ['title', 'category', 'location', 'description', 'image', 'status']
  return required.filter((field) => !project[field])
}

export async function listProjects(req, res, next) {
  try {
    res.json({ projects: await getAllProjects() })
  } catch (error) {
    next(error)
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await getProjectById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    res.json({ project })
  } catch (error) {
    next(error)
  }
}

export async function addProject(req, res, next) {
  try {
    const project = normalizeProjectPayload(req.body)
    const missingFields = validateProject(project)

    if (missingFields.length) {
      return res.status(400).json({ message: `Missing fields: ${missingFields.join(', ')}` })
    }

    res.status(201).json({ project: await createProject(project) })
  } catch (error) {
    next(error)
  }
}

export async function editProject(req, res, next) {
  try {
    const existingProject = await getProjectById(req.params.id)

    if (!existingProject) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    const project = normalizeProjectPayload(req.body)
    const missingFields = validateProject(project)

    if (missingFields.length) {
      return res.status(400).json({ message: `Missing fields: ${missingFields.join(', ')}` })
    }

    res.json({ project: await updateProject(req.params.id, project) })
  } catch (error) {
    next(error)
  }
}

export async function editProgress(req, res, next) {
  try {
    const progress = Number(req.body.progress)

    if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
      return res.status(400).json({ message: 'Progress must be a number between 0 and 100.' })
    }

    const project = await updateProjectProgress(req.params.id, progress)

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    res.json({ project })
  } catch (error) {
    next(error)
  }
}

export async function removeProject(req, res, next) {
  try {
    const deleted = await deleteProject(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    res.json({ message: 'Project deleted successfully.' })
  } catch (error) {
    next(error)
  }
}
