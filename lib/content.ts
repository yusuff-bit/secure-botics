import {
  Bot,
  Scan,
  Siren,
  LayoutDashboard,
  Wrench,
  Radar,
  Cpu,
  Eye,
  Building2,
  Factory,
  Landmark,
  ShoppingBag,
  GraduationCap,
  Hospital,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  summary: string
  features: string[]
}

export const services: Service[] = [
  {
    slug: 'autonomous-patrol-robots',
    title: 'Autonomous Patrol Robots',
    icon: Bot,
    summary:
      'Self-navigating robots that patrol your premises 24/7, adapting routes intelligently and responding to events in real time.',
    features: ['AI Navigation', '24/7 Patrol', 'Obstacle Avoidance'],
  },
  {
    slug: 'smart-surveillance-systems',
    title: 'Smart Surveillance Systems',
    icon: Scan,
    summary:
      'Computer-vision powered monitoring that detects, classifies, and tracks activity with human-level accuracy.',
    features: [
      'Computer Vision',
      'Motion Detection',
      'Live Monitoring',
      'Facial Recognition Ready',
    ],
  },
  {
    slug: 'emergency-response-robotics',
    title: 'Emergency Response Robotics',
    icon: Siren,
    summary:
      'Rapid detection and assessment of hazards with automated alerts that mobilize the right response in seconds.',
    features: ['Hazard Detection', 'Emergency Alerts', 'Incident Assessment'],
  },
  {
    slug: 'fleet-management-platform',
    title: 'Fleet Management Platform',
    icon: LayoutDashboard,
    summary:
      'A unified command center to control, monitor, and analyze your entire robot fleet from anywhere.',
    features: [
      'Remote Robot Control',
      'Live Dashboard',
      'Analytics',
      'Robot Health Monitoring',
    ],
  },
  {
    slug: 'maintenance-and-support',
    title: 'Maintenance & Support',
    icon: Wrench,
    summary:
      'End-to-end lifecycle support keeping your robots secure, updated, and operating at peak performance.',
    features: [
      'Installation',
      'Software Updates',
      'Preventive Maintenance',
      'Technical Support',
    ],
  },
]

export const stats = [
  { value: 99.9, suffix: '%', label: 'Threat detection accuracy', decimals: 1 },
  { value: 24, suffix: '/7', label: 'Autonomous monitoring' },
  { value: 500, suffix: '+', label: 'Hectares under protection' },
  { value: 3.5, suffix: 's', label: 'Average alert response', decimals: 1 },
]

export const industries = [
  {
    title: 'Corporate & Enterprise',
    icon: Building2,
    description:
      'Protect offices, data centers, and campuses with intelligent patrol and access monitoring.',
  },
  {
    title: 'Industrial & Manufacturing',
    icon: Factory,
    description:
      'Round-the-clock surveillance for plants, warehouses, and logistics hubs.',
  },
  {
    title: 'Government & Critical Infrastructure',
    icon: Landmark,
    description:
      'Safeguard high-value assets and public infrastructure with autonomous vigilance.',
  },
  {
    title: 'Retail & Commercial',
    icon: ShoppingBag,
    description:
      'Deter theft and protect customers across malls, stores, and commercial complexes.',
  },
  {
    title: 'Education Campuses',
    icon: GraduationCap,
    description:
      'Keep students and staff safe with discreet, always-on campus monitoring.',
  },
  {
    title: 'Healthcare Facilities',
    icon: Hospital,
    description:
      'Secure hospitals and clinics while maintaining a calm, safe environment.',
  },
]

export const technologies = [
  {
    title: 'Computer Vision',
    icon: Eye,
    description:
      'Deep-learning perception that identifies people, vehicles, and anomalies in any lighting.',
  },
  {
    title: 'Autonomous Navigation',
    icon: Radar,
    description:
      'LiDAR and sensor-fusion SLAM for precise mapping and obstacle avoidance.',
  },
  {
    title: 'Edge AI Compute',
    icon: Cpu,
    description:
      'On-device inference for low-latency decisions without relying on the cloud.',
  },
  {
    title: 'Real-Time Monitoring',
    icon: LayoutDashboard,
    description:
      'Live telemetry, video, and analytics streamed to a single command dashboard.',
  },
]

export const testimonials = [
  {
    quote:
      'Secure Botics transformed our facility security. The autonomous patrols catch what our team used to miss, and the response times are extraordinary.',
    name: 'Adaeze Okonkwo',
    role: 'Head of Security, Lagos Industrial Park',
  },
  {
    quote:
      'The fleet dashboard gives us complete visibility across three sites. It feels like we tripled our security team overnight.',
    name: 'Michael Adeyemi',
    role: 'Operations Director, Sahel Logistics',
  },
  {
    quote:
      'Deployment was seamless and the support has been world-class. These robots are genuinely a decade ahead of anything we evaluated.',
    name: 'Fatima Bello',
    role: 'Facilities Manager, Meridian Group',
  },
]
