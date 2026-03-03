export interface Career {
  id: string;
  name: string;
  description: string;
}

export interface CareerCategory {
  id: string;
  title: string;
  icon: string;
  type?: 'uclv' | 'other';
  careers: Career[];
}

export interface UniversityGroup {
  ministry: string;
  universities: string[];
}

export interface GuidePoint {
  type: 'paragraph' | 'point';
  text: string;
  title?: string;
  icon?: string;
}

export interface GuideSection {
  id: string;
  title: string;
  icon?: string;
  content: (string | GuidePoint)[]; 
}