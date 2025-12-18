'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Search, Download, Share2, Filter, Code, User, Mail, Phone, Award, TrendingUp, Target, Star, ExternalLink, X, ChevronDown } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  student_id: string;
  branch: string;
  year: number;
  cgpa: number;
  employability_score: number;
  skills: string[];
  achievements: string[];
  projects: number;
  credits_earned: number;
  github?: string;
  linkedin?: string;
  portfolio?: string;
}

const ALL_SKILLS = [
  'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'TypeScript', 'Angular',
  'Vue.js', 'Django', 'Flask', 'Spring Boot', 'MongoDB', 'PostgreSQL', 'MySQL',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Machine Learning', 'Deep Learning',
  'Data Science', 'UI/UX Design', 'Figma', 'Git', 'REST API', 'GraphQL', 'Redis',
  'Microservices', 'DevOps', 'CI/CD', 'TensorFlow', 'PyTorch', 'Blockchain',
  'Solidity', 'React Native', 'Flutter', 'Swift', 'Kotlin', 'Go', 'Rust'
];

const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@dtu.ac.in',
    phone: '+91 98765 43210',
    student_id: 'DTU2021001',
    branch: 'Computer Science',
    year: 3,
    cgpa: 8.7,
    employability_score: 92,
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker'],
    achievements: [
      'Winner - Smart India Hackathon 2024',
      'Google Summer of Code 2024',
      'Published research paper in IEEE',
      'Led team of 5 in college tech fest'
    ],
    projects: 8,
    credits_earned: 580,
    github: 'github.com/rahulkumar',
    linkedin: 'linkedin.com/in/rahulkumar',
    portfolio: 'rahulkumar.dev'
  },
  {
    id: '2',
    name: 'Ananya Singh',
    email: 'ananya.singh@dtu.ac.in',
    phone: '+91 98765 43211',
    student_id: 'DTU2021002',
    branch: 'Computer Science',
    year: 3,
    cgpa: 9.2,
    employability_score: 95,
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'React', 'Django', 'AWS'],
    achievements: [
      'Best AI Project - TechFest 2024',
      'Microsoft Student Partner',
      'Top 10 in ACM ICPC Regionals',
      'Published ML paper in Springer'
    ],
    projects: 12,
    credits_earned: 720,
    github: 'github.com/ananyasingh',
    linkedin: 'linkedin.com/in/ananyasingh',
    portfolio: 'ananyasingh.io'
  },
  {
    id: '3',
    name: 'Vikram Patel',
    email: 'vikram.patel@dtu.ac.in',
    phone: '+91 98765 43212',
    student_id: 'DTU2021003',
    branch: 'Information Technology',
    year: 4,
    cgpa: 8.5,
    employability_score: 88,
    skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes', 'AWS'],
    achievements: [
      'Amazon SDE Intern 2024',
      'Flipkart Hackathon Winner',
      'Core member - Coding Club',
      'Mentored 20+ juniors'
    ],
    projects: 10,
    credits_earned: 650,
    github: 'github.com/vikrampatel',
    linkedin: 'linkedin.com/in/vikrampatel'
  },
  {
    id: '4',
    name: 'Priya Sharma',
    email: 'priya.sharma@dtu.ac.in',
    phone: '+91 98765 43213',
    student_id: 'DTU2021004',
    branch: 'Computer Science',
    year: 3,
    cgpa: 8.9,
    employability_score: 90,
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'Redis'],
    achievements: [
      'Full Stack Developer Intern at Startup',
      'Won college hackathon 3 times',
      'Contributed to 5+ open source projects',
      'Tech blog with 10k+ readers'
    ],
    projects: 15,
    credits_earned: 680,
    github: 'github.com/priyasharma',
    linkedin: 'linkedin.com/in/priyasharma',
    portfolio: 'priyasharma.com'
  },
  {
    id: '5',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@dtu.ac.in',
    phone: '+91 98765 43214',
    student_id: 'DTU2021005',
    branch: 'Electronics',
    year: 4,
    cgpa: 8.3,
    employability_score: 86,
    skills: ['Python', 'C++', 'Embedded Systems', 'IoT', 'Machine Learning', 'TensorFlow'],
    achievements: [
      'Best Hardware Project Award',
      'Patent filed for IoT device',
      'Research Assistant - AI Lab',
      'Published 2 conference papers'
    ],
    projects: 9,
    credits_earned: 590,
    github: 'github.com/arjunmehta',
    linkedin: 'linkedin.com/in/arjunmehta'
  },
  {
    id: '6',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@dtu.ac.in',
    phone: '+91 98765 43215',
    student_id: 'DTU2021006',
    branch: 'Computer Science',
    year: 3,
    cgpa: 9.0,
    employability_score: 93,
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'DevOps', 'CI/CD'],
    achievements: [
      'Google Cloud Certified',
      'AWS Solutions Architect',
      'Led DevOps transformation project',
      'Speaker at tech conferences'
    ],
    projects: 11,
    credits_earned: 700,
    github: 'github.com/snehareddy',
    linkedin: 'linkedin.com/in/snehareddy',
    portfolio: 'snehareddy.tech'
  }
];

export default function SkillMatcherPage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [minCGPA, setMinCGPA] = useState(0);
  const [minEmployability, setMinEmployability] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const handleSkillClick = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      const newSkills = selectedSkills.filter(s => s !== skill);
      setSelectedSkills(newSkills);
      filterStudents(newSkills, minCGPA, minEmployability);
    } else {
      const newSkills = [...selectedSkills, skill];
      setSelectedSkills(newSkills);
      filterStudents(newSkills, minCGPA, minEmployability);
    }
  };

  const filterStudents = (skills: string[], cgpa: number, employability: number) => {
    let filtered = MOCK_STUDENTS;

    if (skills.length > 0) {
      filtered = filtered.filter(student =>
        skills.every(skill => student.skills.includes(skill))
      );
    }

    if (cgpa > 0) {
      filtered = filtered.filter(student => student.cgpa >= cgpa);
    }

    if (employability > 0) {
      filtered = filtered.filter(student => student.employability_score >= employability);
    }

    setFilteredStudents(filtered);
  };

  const handleCGPAChange = (value: number) => {
    setMinCGPA(value);
    filterStudents(selectedSkills, value, minEmployability);
  };

  const handleEmployabilityChange = (value: number) => {
    setMinEmployability(value);
    filterStudents(selectedSkills, minCGPA, value);
  };

  const clearFilters = () => {
    setSelectedSkills([]);
    setMinCGPA(0);
    setMinEmployability(0);
    setFilteredStudents(MOCK_STUDENTS);
  };

  const downloadStudentData = () => {
    const data = filteredStudents.map(s => ({
      Name: s.name,
      Email: s.email,
      Phone: s.phone,
      'Student ID': s.student_id,
      Branch: s.branch,
      Year: s.year,
      CGPA: s.cgpa,
      'Employability Score': s.employability_score,
      Skills: s.skills.join(', '),
      Projects: s.projects,
      Credits: s.credits_earned,
      GitHub: s.github || 'N/A',
      LinkedIn: s.linkedin || 'N/A'
    }));

    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skill_matched_students_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const shareStudentList = () => {
    const studentList = filteredStudents.map(s => `${s.name} (${s.student_id})`).join('\n');
    const text = `Skill Matched Students (${filteredStudents.length}):\n\n${studentList}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Skill Matched Students',
        text: text
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Student list copied to clipboard!');
    }
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Dr. Rajesh Kumar" userEmail="placement@dtu.ac.in" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Skill Matcher</h1>
            <p className="text-neutral-mediumGray">
              Find and filter students based on skills, achievements, and performance metrics
            </p>
          </div>

          {/* Skills Selection */}
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center space-x-2">
                <Code className="text-accent-crimson" size={24} />
                <span>Select Skills</span>
              </h3>
              <button
                onClick={clearFilters}
                className="text-sm text-accent-crimson hover:text-accent-darkCrimson"
              >
                Clear All Filters
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {ALL_SKILLS.slice(0, 20).map((skill) => (
                <button
                  key={skill}
                  onClick={() => handleSkillClick(skill)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedSkills.includes(skill)
                      ? 'bg-accent-crimson text-white'
                      : 'bg-neutral-charcoal text-neutral-mediumGray hover:bg-neutral-darkGray hover:text-white'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="text-sm text-accent-crimson hover:text-accent-darkCrimson flex items-center space-x-1"
            >
              <span>Show More Skills</span>
              <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {showFilters && (
              <div className="mt-4 pt-4 border-t border-neutral-mediumGray/20 flex flex-wrap gap-2">
                {ALL_SKILLS.slice(20).map((skill) => (
                  <button
                    key={skill}
                    onClick={() => handleSkillClick(skill)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedSkills.includes(skill)
                        ? 'bg-accent-crimson text-white'
                        : 'bg-neutral-charcoal text-neutral-mediumGray hover:bg-neutral-darkGray hover:text-white'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Additional Filters */}
          <div className="card mb-6">
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
              <Filter className="text-accent-crimson" size={24} />
              <span>Additional Filters</span>
            </h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">
                  Minimum CGPA: {minCGPA.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={minCGPA}
                  onChange={(e) => handleCGPAChange(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">
                  Minimum Employability Score: {minEmployability}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={minEmployability}
                  onChange={(e) => handleEmployabilityChange(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold">
                Matched Students <span className="text-accent-crimson">({filteredStudents.length})</span>
              </h3>
              {selectedSkills.length > 0 && (
                <p className="text-sm text-neutral-mediumGray mt-1">
                  Filtered by: {selectedSkills.join(', ')}
                </p>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={shareStudentList}
                className="btn-secondary flex items-center space-x-2"
                disabled={filteredStudents.length === 0}
              >
                <Share2 size={18} />
                <span>Share</span>
              </button>
              <button
                onClick={downloadStudentData}
                className="btn-primary flex items-center space-x-2"
                disabled={filteredStudents.length === 0}
              >
                <Download size={18} />
                <span>Download CSV</span>
              </button>
            </div>
          </div>

          {/* Student Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredStudents.map((student) => (
              <div key={student.id} className="card hover:border-accent-crimson/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-accent-crimson/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-accent-crimson">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{student.name}</h4>
                      <p className="text-sm text-neutral-mediumGray">{student.student_id}</p>
                      <p className="text-sm text-neutral-mediumGray">{student.branch} • Year {student.year}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="text-accent-crimson hover:text-accent-darkCrimson"
                  >
                    <ExternalLink size={20} />
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{student.cgpa.toFixed(1)}</p>
                    <p className="text-xs text-neutral-mediumGray">CGPA</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent-crimson">{student.employability_score}</p>
                    <p className="text-xs text-neutral-mediumGray">Score</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{student.projects}</p>
                    <p className="text-xs text-neutral-mediumGray">Projects</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-neutral-mediumGray mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {student.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          selectedSkills.includes(skill)
                            ? 'bg-accent-crimson/20 text-accent-crimson'
                            : 'bg-neutral-charcoal text-neutral-lightGray'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                    {student.skills.length > 4 && (
                      <span className="px-2 py-1 rounded text-xs font-medium bg-neutral-charcoal text-neutral-lightGray">
                        +{student.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Top Achievement */}
                <div className="bg-gradient-to-r from-accent-crimson/10 to-purple-500/10 border border-accent-crimson/20 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Award className="text-accent-crimson flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-sm">{student.achievements[0]}</p>
                  </div>
                </div>

                {/* Contact Actions */}
                <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-neutral-mediumGray/20">
                  <a
                    href={`mailto:${student.email}`}
                    className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center space-x-1"
                  >
                    <Mail size={14} />
                    <span>Email</span>
                  </a>
                  <a
                    href={`tel:${student.phone}`}
                    className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center space-x-1"
                  >
                    <Phone size={14} />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="card text-center py-12">
              <User className="mx-auto mb-4 text-neutral-mediumGray" size={48} />
              <h3 className="text-xl font-bold mb-2">No Students Found</h3>
              <p className="text-neutral-mediumGray">
                Try adjusting your filters or selecting different skills
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-neutral-darkGray border-b border-neutral-mediumGray/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Student Profile</h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-neutral-mediumGray hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start space-x-6 mb-6">
                <div className="w-24 h-24 bg-accent-crimson/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-4xl font-bold text-accent-crimson">
                    {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{selectedStudent.name}</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm text-neutral-mediumGray">
                    <div className="flex items-center space-x-2">
                      <Mail size={14} />
                      <span>{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone size={14} />
                      <span>{selectedStudent.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User size={14} />
                      <span>{selectedStudent.student_id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp size={14} />
                      <span>{selectedStudent.branch} • Year {selectedStudent.year}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold mb-1">{selectedStudent.cgpa.toFixed(2)}</p>
                  <p className="text-sm text-neutral-mediumGray">CGPA</p>
                </div>
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold text-accent-crimson mb-1">{selectedStudent.employability_score}</p>
                  <p className="text-sm text-neutral-mediumGray">Employability</p>
                </div>
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold mb-1">{selectedStudent.projects}</p>
                  <p className="text-sm text-neutral-mediumGray">Projects</p>
                </div>
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold mb-1">{selectedStudent.credits_earned}</p>
                  <p className="text-sm text-neutral-mediumGray">Credits</p>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h4 className="text-lg font-bold mb-3">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 bg-accent-crimson/20 text-accent-crimson rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-lg font-bold mb-3">Achievements</h4>
                <div className="space-y-3">
                  {selectedStudent.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-start space-x-3 bg-neutral-charcoal rounded-lg p-3">
                      <Award className="text-accent-crimson flex-shrink-0 mt-0.5" size={18} />
                      <p className="text-sm">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-bold mb-3">Links</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedStudent.github && (
                    <a
                      href={`https://${selectedStudent.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Code size={16} />
                      <span>GitHub</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {selectedStudent.linkedin && (
                    <a
                      href={`https://${selectedStudent.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <User size={16} />
                      <span>LinkedIn</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {selectedStudent.portfolio && (
                    <a
                      href={`https://${selectedStudent.portfolio}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Star size={16} />
                      <span>Portfolio</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
