import {
  FiActivity,
  FiAward,
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiCpu,
  FiGrid,
  FiLayers,
  FiMapPin,
  FiShield,
  FiTool,
  FiTrendingUp,
} from 'react-icons/fi'

export const company = {
  name: 'PREETI CONSTRUCTIONS',
  tagline: 'Engineering dependable infrastructure for Telangana and beyond.',
  platform: 'Civil, infrastructure, and mechanical project delivery with disciplined site execution, safety-led planning, and transparent progress communication.',
  phone: '+91 96528 43273',
  email: 'preeticonstructions99@gmail.com',
  address:
    'Building No. 7-68, BCH/F2/P16, Airtel Galli, Gajwel, Siddipet, Telangana - 502278',
}

export const stats = [
  { label: 'Projects Completed', value: 48, suffix: '+' },
  { label: 'Ongoing Projects', value: 9, suffix: '+' },
  { label: 'Years of Experience', value: 12, suffix: '+' },
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
]

export const projects = [
  {
    title: 'Underground Irrigation Canal Project - Gajwel',
    category: 'Infrastructure',
    location: 'Gajwel, Telangana',
    status: 'In Progress',
    progress: 72,
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Canal lining, underground flow management, excavation monitoring, and milestone reporting for an irrigation network.',
  },
  {
    title: 'Commercial Building Construction - Hyderabad',
    category: 'Civil Construction',
    location: 'Hyderabad, Telangana',
    status: 'Planning',
    progress: 38,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Multi-floor commercial structure with digital quality checks, procurement tracking, and weekly client progress reviews.',
  },
  {
    title: 'Industrial Mechanical Works - Telangana',
    category: 'Mechanical Works',
    location: 'Telangana',
    status: 'Execution',
    progress: 64,
    image:
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Fabrication, equipment alignment, plant maintenance workflows, and safety-first progress management.',
  },
  {
    title: 'Government Road Utility Upgrade',
    category: 'Government Projects',
    location: 'Siddipet, Telangana',
    status: 'Completed',
    progress: 100,
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Public infrastructure coordination with transparent stage approvals and handover documentation.',
  },
]

export const services = [
  {
    title: 'Civil Construction',
    icon: FiBriefcase,
    description:
      'Residential, commercial, and structural works executed with measured planning, material accountability, and quality checkpoints.',
  },
  {
    title: 'Mechanical Works',
    icon: FiTool,
    description:
      'Industrial fabrication, installation, maintenance, and equipment support guided by site safety and technical documentation.',
  },
  {
    title: 'Infrastructure Development',
    icon: FiLayers,
    description:
      'Canals, roads, utilities, site development, and large-format engineering work with milestone visibility and field coordination.',
  },
  {
    title: 'Government Projects',
    icon: FiShield,
    description:
      'Compliance-aware execution, tender-support workflows, and milestone documentation for public sector and institutional projects.',
  },
]

export const reasons = [
  { title: 'Quality Control', icon: FiAward, text: 'Structured inspections, durable material choices, and accountable supervision from foundation to handover.' },
  { title: 'Client Trust', icon: FiCheckCircle, text: 'Clear communication, practical reporting, and dependable coordination for every project stakeholder.' },
  { title: 'Site Monitoring', icon: FiActivity, text: 'Progress, blockers, documents, and site activity organized for faster project decisions.' },
  { title: 'Timely Delivery', icon: FiClock, text: 'Schedule discipline backed by weekly planning, resource coordination, and escalation workflows.' },
]

export const values = [
  'Engineering discipline',
  'Safety-led execution',
  'Durable construction quality',
  'Transparent communication',
  'Timely project delivery',
  'Long-term client trust',
]

export const dashboardMetrics = [
  { label: 'Site Progress', value: '72%', icon: FiTrendingUp },
  { label: 'Active Teams', value: '14', icon: FiGrid },
  { label: 'Open Issues', value: '06', icon: FiCpu },
  { label: 'Locations', value: '03', icon: FiMapPin },
]
