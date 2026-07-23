export type DegreeLevel = 'Undergraduate' | 'Master\'s' | 'Ph.D.' | 'Certificate';

export type AcademicCategory =
  | 'All'
  | 'Computing & AI'
  | 'Engineering & Tech'
  | 'Medicine & Bio'
  | 'Business & Finance'
  | 'Arts & Humanities'
  | 'Law & Policy';

export interface AcademicProgram {
  id: string;
  title: string;
  category: AcademicCategory;
  level: DegreeLevel;
  duration: string;
  credits: number;
  annualTuition: number;
  description: string;
  careerPath: string;
  employmentRate: string;
  startingSalary: string;
  featuredCourse: string;
  facultyLead: string;
  imageUrl: string;
  tags: string[];
}

export interface CampusHotspot {
  id: string;
  name: string;
  category: 'Academic' | 'Research' | 'Athletics' | 'Residential' | 'Culture';
  description: string;
  fullDetails: string;
  status: 'Open 24/7' | 'Open (8 AM - 10 PM)' | 'Event in Progress' | 'Open Today';
  imageUrl: string;
  coordinates: { x: number; y: number }; // Percentage on map canvas
  features: string[];
  stats: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Conference' | 'Hackathon' | 'Arts' | 'Sports' | 'Admissions';
  date: string;
  time: string;
  location: string;
  speaker?: string;
  description: string;
  imageUrl: string;
  attendeesCount: number;
}

export interface ResearchHighlight {
  id: string;
  title: string;
  lab: string;
  leadResearcher: string;
  summary: string;
  impactScore: string;
  category: string;
  imageUrl: string;
  date: string;
}

export interface StudentClub {
  id: string;
  name: string;
  category: 'Technology' | 'Competition' | 'Culture' | 'Sports' | 'Leadership';
  description: string;
  members: number;
  meetingTime: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'aura';
  text: string;
  timestamp: string;
}
