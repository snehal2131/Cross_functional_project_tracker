export interface Project {
  id: string;
  name: string;
  description: string;
  department: 'Product' | 'Ops' | 'HR' | 'Marketing';
  status: 'On Track' | 'At Risk' | 'Blocked';
  progress: number;
  dueDate: string;
  team: string[];
  tasks?: Task[];
}

export interface Task {
  name: string;
  completed: boolean;
}

export interface OKR {
  id: string;
  objective: string;
  department: 'Product' | 'Ops' | 'HR' | 'Marketing';
  keyResults: KeyResult[];
}

export interface KeyResult {
  name: string;
  progress: number;
}
