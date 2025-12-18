// API client with authentication
export class APIClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
    
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  }

  // Auth
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(data: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMe() {
    return this.request('/auth/me');
  }

  // Colleges
  async getColleges() {
    return this.request('/colleges');
  }

  // Student
  async getStudentProfile() {
    return this.request('/student/profile');
  }

  async getStudentTasks() {
    return this.request('/student/tasks');
  }

  async getStudentActivities() {
    return this.request('/student/activities');
  }

  async submitTask(taskId: string, submissionData: any) {
    return this.request('/student/submit-task', {
      method: 'POST',
      body: JSON.stringify({ taskId, submissionData }),
    });
  }

  // Placement Cell
  async getPlacementAnalytics() {
    return this.request('/placement/analytics');
  }

  async getVerificationQueue() {
    return this.request('/placement/verification-queue');
  }

  async verifyStudent(requestId: string, approved: boolean) {
    return this.request('/placement/verify-student', {
      method: 'POST',
      body: JSON.stringify({ requestId, approved }),
    });
  }

  async getTalentPools() {
    return this.request('/placement/talent-pools');
  }

  async createTalentPool(name: string, description: string) {
    return this.request('/placement/talent-pools', {
      method: 'POST',
      body: JSON.stringify({ name, description }),
    });
  }

  // Recruiter
  async getRecruiterTalentPools() {
    return this.request('/recruiter/talent-pools');
  }

  async getCandidates(poolId?: string) {
    const query = poolId ? `?poolId=${poolId}` : '';
    return this.request(`/recruiter/candidates${query}`);
  }

  async shortlistCandidate(studentId: string, notes?: string) {
    return this.request('/recruiter/shortlist', {
      method: 'POST',
      body: JSON.stringify({ studentId, notes }),
    });
  }

  async getShortlistedCandidates() {
    return this.request('/recruiter/shortlist');
  }
}

export const apiClient = new APIClient();
