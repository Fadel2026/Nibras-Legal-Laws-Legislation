
export interface Legislation {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'draft' | 'repealed';
  publishDate: string;
  content: string;
  version: string;
  tags: string[];
}

export type ViewState = 'dashboard' | 'list' | 'detail' | 'add';

export interface DashboardStats {
  totalLaws: number;
  activeLaws: number;
  drafts: number;
  categoriesCount: number;
}
