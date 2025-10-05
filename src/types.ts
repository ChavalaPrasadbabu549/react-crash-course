export interface Project {
  id: number;
  name: string;
  status: string;
}

export interface Employee {
  id: number;
  name: { first: string; last: string };
  email: string;
  department: string;
  role: string;
  location: { city: string; country: string };
  projects: Project[];
}
