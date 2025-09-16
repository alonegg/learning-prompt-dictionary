// 分类类型
export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompt_count?: number;
  created_at?: string;
  updated_at?: string;
}

// 标签类型
export interface Tag {
  id: string;
  name: string;
  color: string;
  created_at?: string;
}

// 提示词类型
export interface Prompt {
  id: string;
  title: string;
  content: string;
  category_id: string;
  category?: Category;
  difficulty: '初级' | '中级' | '高级';
  description: string;
  example_usage: string;
  usage_count: number;
  is_featured: boolean;
  tags?: Tag[];
  created_at: string;
  updated_at: string;
}

// API响应类型
export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
  message?: string;
}

// 搜索参数类型
export interface SearchParams {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  difficulty?: string;
  tags?: string[];
}