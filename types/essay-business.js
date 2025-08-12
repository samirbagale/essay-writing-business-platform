// Constants and types for Essay Writing Business Portal

export const AssignmentStatus = {
  PENDING: 'pending',
  UNASSIGNED: 'unassigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  REJECTED: 'rejected',
};

export const UserRole = {
  USER: 'user',
  FULFILLER: 'fulfiller',
  ADMIN: 'admin',
  DATA_ENTRY: 'data_entry',
};

// Comprehensive Academic Level System - 16 levels
export const AcademicLevel = {
  HIGH_SCHOOL: 'high_school',
  FOUNDATION: 'foundation',
  UNDERGRADUATE_YEAR1: 'undergraduate_year1',
  UNDERGRADUATE_YEAR2: 'undergraduate_year2',
  UNDERGRADUATE_YEAR3: 'undergraduate_year3',
  UNDERGRADUATE_YEAR4: 'undergraduate_year4',
  HONOURS: 'honours',
  GRADUATE_COURSEWORK: 'graduate_coursework',
  GRADUATE_RESEARCH: 'graduate_research',
  POSTGRADUATE_DIPLOMA: 'postgraduate_diploma',
  MBA: 'mba',
  DOCTORATE: 'doctorate',
  POSTDOC: 'postdoc',
  PROFESSIONAL_CERT: 'professional_cert',
  VOCATIONAL: 'vocational',
  LANGUAGE_SCHOOL: 'language_school',
};

// Academic Level Options for Dropdowns
export const ACADEMIC_LEVEL_OPTIONS = [
  { value: AcademicLevel.HIGH_SCHOOL, label: 'High School / Secondary School' },
  { value: AcademicLevel.FOUNDATION, label: 'Foundation / Pathway Program' },
  {
    value: AcademicLevel.UNDERGRADUATE_YEAR1,
    label: 'Undergraduate – Year 1 (Freshman)',
  },
  {
    value: AcademicLevel.UNDERGRADUATE_YEAR2,
    label: 'Undergraduate – Year 2 (Sophomore)',
  },
  {
    value: AcademicLevel.UNDERGRADUATE_YEAR3,
    label: 'Undergraduate – Year 3 (Junior)',
  },
  {
    value: AcademicLevel.UNDERGRADUATE_YEAR4,
    label: 'Undergraduate – Year 4 (Senior)',
  },
  { value: AcademicLevel.HONOURS, label: 'Honours Program' },
  {
    value: AcademicLevel.GRADUATE_COURSEWORK,
    label: "Graduate / Master's – Coursework",
  },
  {
    value: AcademicLevel.GRADUATE_RESEARCH,
    label: "Graduate / Master's – Research",
  },
  { value: AcademicLevel.POSTGRADUATE_DIPLOMA, label: 'Postgraduate Diploma' },
  { value: AcademicLevel.MBA, label: 'MBA / Executive MBA' },
  { value: AcademicLevel.DOCTORATE, label: 'Doctorate / PhD' },
  { value: AcademicLevel.POSTDOC, label: 'Postdoc / Research Fellow' },
  {
    value: AcademicLevel.PROFESSIONAL_CERT,
    label: 'Professional Certification (CPA, ACCA, CFA, PMP)',
  },
  { value: AcademicLevel.VOCATIONAL, label: 'Vocational / TAFE / Polytechnic' },
  {
    value: AcademicLevel.LANGUAGE_SCHOOL,
    label: 'Language School / ESL / EAP (English for Academic Purposes)',
  },
];

// Student Categories - 13 categories
export const StudentCategory = {
  STEM: 'stem',
  BUSINESS: 'business',
  ARTS_HUMANITIES: 'arts_humanities',
  LAW: 'law',
  MEDICINE: 'medicine',
  NURSING: 'nursing',
  PSYCHOLOGY: 'psychology',
  EDUCATION: 'education',
  IT_COMPUTER: 'it_computer',
  ARCHITECTURE: 'architecture',
  HOSPITALITY: 'hospitality',
  MEDIA: 'media',
  THESIS: 'thesis',
};

// Student Category Options for Dropdowns
export const STUDENT_CATEGORY_OPTIONS = [
  {
    value: StudentCategory.STEM,
    label: 'STEM (Science, Tech, Engineering, Math)',
  },
  { value: StudentCategory.BUSINESS, label: 'Business / Commerce' },
  { value: StudentCategory.ARTS_HUMANITIES, label: 'Arts / Humanities' },
  { value: StudentCategory.LAW, label: 'Law / Legal Studies' },
  { value: StudentCategory.MEDICINE, label: 'Medicine / Health Sciences' },
  { value: StudentCategory.NURSING, label: 'Nursing' },
  { value: StudentCategory.PSYCHOLOGY, label: 'Psychology / Social Sciences' },
  { value: StudentCategory.EDUCATION, label: 'Education / Teaching' },
  { value: StudentCategory.IT_COMPUTER, label: 'IT / Computer Science' },
  { value: StudentCategory.ARCHITECTURE, label: 'Architecture / Design' },
  { value: StudentCategory.HOSPITALITY, label: 'Hospitality / Tourism' },
  { value: StudentCategory.MEDIA, label: 'Media / Communication' },
  { value: StudentCategory.THESIS, label: 'Thesis / Dissertation Support' },
];

// Subject System
export const Subject = {
  ENGLISH: 'english',
  HISTORY: 'history',
  MATHEMATICS: 'mathematics',
  SCIENCE: 'science',
  BUSINESS: 'business',
  PSYCHOLOGY: 'psychology',
  SOCIOLOGY: 'sociology',
  PHILOSOPHY: 'philosophy',
  OTHER: 'other',
};

// Helper function to get academic level display name
export const getAcademicLevelDisplayName = (value) => {
  const level = ACADEMIC_LEVEL_OPTIONS.find((level) => level.value === value);
  return level ? level.label : 'Not specified';
};

// Helper function to get category display name
export const getCategoryDisplayName = (value) => {
  const category = STUDENT_CATEGORY_OPTIONS.find((cat) => cat.value === value);
  if (category) return category.label;

  // Legacy categories for backward compatibility
  const categoryMap = {
    regular: 'Regular Student',
    international: 'International Student',
    part_time: 'Part-time Student',
    distance: 'Distance Learning',
    exchange: 'Exchange Student',
  };
  return categoryMap[value] || 'Not specified';
};

// Helper function to check if academic level is undergraduate
export const isUndergraduate = (academicLevel) => {
  return academicLevel?.includes('undergraduate');
};

// Helper function to check if academic level is graduate
export const isGraduate = (academicLevel) => {
  return (
    academicLevel?.includes('graduate') ||
    academicLevel?.includes('mba') ||
    academicLevel?.includes('doctorate') ||
    academicLevel?.includes('postdoc')
  );
};

// Helper functions for status badges
export const getStatusColor = (status) => {
  switch (status) {
    case AssignmentStatus.PENDING:
    case AssignmentStatus.UNASSIGNED:
      return 'bg-yellow-100 text-yellow-800';
    case AssignmentStatus.IN_PROGRESS:
      return 'bg-blue-100 text-blue-800';
    case AssignmentStatus.COMPLETED:
      return 'bg-green-100 text-green-800';
    case AssignmentStatus.REJECTED:
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getStatusText = (status) => {
  switch (status) {
    case AssignmentStatus.PENDING:
      return 'Pending';
    case AssignmentStatus.UNASSIGNED:
      return 'Unassigned';
    case AssignmentStatus.IN_PROGRESS:
      return 'In Progress';
    case AssignmentStatus.COMPLETED:
      return 'Completed';
    case AssignmentStatus.REJECTED:
      return 'Rejected';
    default:
      return 'Unknown';
  }
};

// Assignment Interface/Factory
export const createAssignment = ({
  id = null,
  title = '',
  subject = Subject.OTHER,
  level = AcademicLevel.HIGH_SCHOOL,
  instructions = '',
  deadline = null,
  attachments = [],
  status = AssignmentStatus.UNASSIGNED,
  userId = null,
  fulfillerId = null,
  createdAt = new Date(),
  updatedAt = new Date(),
  wordCount = 0,
  budget = 0,
  turnitinRequired = true,
}) => ({
  id,
  title,
  subject,
  level,
  instructions,
  deadline,
  attachments,
  status,
  userId,
  fulfillerId,
  createdAt,
  updatedAt,
  wordCount,
  budget,
  turnitinRequired,
});

// User Interface/Factory
export const createUser = ({
  id = null,
  name = '',
  email = '',
  role = UserRole.USER,
  status = 'active',
  createdAt = new Date(),
  updatedAt = new Date(),
  totalOrders = 0,
  completedOrders = 0,
  avatar = null,
}) => ({
  id,
  name,
  email,
  role,
  status,
  createdAt,
  updatedAt,
  totalOrders,
  completedOrders,
  avatar,
});

// Fulfiller Submission Interface/Factory
export const createFulfillerSubmission = ({
  assignmentId = null,
  files = [],
  notes = '',
  submittedAt = new Date(),
}) => ({
  assignmentId,
  files: files.map((file) => ({
    filename: file.name,
    originalName: file.name,
    mimeType: file.type,
    size: file.size,
    url: file.url || '',
    type: 'FINAL_FILE',
    notes,
    uploadedAt: submittedAt,
    updatedAt: submittedAt,
  })),
});

// Quality Review Metrics Interface/Factory
export const createQualityMetrics = ({
  totalSubmissions = 0,
  pendingReview = 0,
  approved = 0,
  revisionRequired = 0,
  revisionRate = 0,
  averageTurnaroundTime = 0,
  qualityScore = 0,
}) => ({
  totalSubmissions,
  pendingReview,
  approved,
  revisionRequired,
  revisionRate,
  averageTurnaroundTime,
  qualityScore,
});
