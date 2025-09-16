import type { Category, Prompt, Tag } from '../types/index.js';

// 分类数据
export const categories: Category[] = [
  {
    id: 'study-methods',
    name: '学习方法',
    description: '提升学习效率的方法和技巧',
    icon: '📚',
    prompt_count: 25
  },
  {
    id: 'homework-help',
    name: '作业辅导',
    description: '各学科作业问题解答和指导',
    icon: '✏️',
    prompt_count: 18
  },
  {
    id: 'exam-prep',
    name: '考试准备',
    description: '考试复习和应试技巧',
    icon: '📝',
    prompt_count: 22
  },
  {
    id: 'research-writing',
    name: '研究写作',
    description: '学术写作和研究方法指导',
    icon: '🔬',
    prompt_count: 15
  },
  {
    id: 'language-learning',
    name: '语言学习',
    description: '外语学习和练习方法',
    icon: '🌍',
    prompt_count: 20
  },
  {
    id: 'coding-programming',
    name: '编程学习',
    description: '编程概念和代码调试帮助',
    icon: '💻',
    prompt_count: 30
  },
  {
    id: 'math-science',
    name: '数理科学',
    description: '数学和科学问题解答',
    icon: '🧮',
    prompt_count: 16
  },
  {
    id: 'creative-thinking',
    name: '创意思维',
    description: '激发创造力和批判性思维',
    icon: '💡',
    prompt_count: 12
  }
];

// 标签数据
export const tags: Tag[] = [
  { id: '1', name: '时间管理', color: '#10B981' },
  { id: '2', name: '学习方法', color: '#3B82F6' },
  { id: '3', name: '记忆技巧', color: '#8B5CF6' },
  { id: '4', name: '考试技巧', color: '#F59E0B' },
  { id: '5', name: '写作指导', color: '#EF4444' },
  { id: '6', name: '数学', color: '#06B6D4' },
  { id: '7', name: '英语', color: '#84CC16' },
  { id: '8', name: '编程', color: '#6366F1' }
];

// 提示词数据
export const prompts: Prompt[] = [
  {
    id: '1',
    title: '学习计划制定助手',
    content: '我是一名学生，需要制定一个高效的学习计划。请根据我的具体情况（学习目标、可用时间、学习习惯等）帮我制定一个详细的学习计划，包括每日安排、重点科目分配、复习策略等。\n\n请告诉我：\n1. 你的学习目标是什么？\n2. 每天可用于学习的时间有多少？\n3. 你比较擅长的学习方式是什么？\n4. 目前最需要提升的科目或技能是什么？',
    category_id: 'study-methods',
    difficulty: '初级',
    description: '帮助学生制定个性化的学习计划',
    example_usage: '适用于新学期开始或准备考试时制定学习安排',
    usage_count: 1250,
    is_featured: true,
    tags: [tags[0], tags[1]],
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-01-15T08:00:00Z'
  },
  {
    id: '2',
    title: '作业难题解答',
    content: '我在做{科目}作业时遇到了一道难题：{具体题目}。请帮我分析这道题的解题思路，逐步引导我找到答案，而不是直接给出答案。重点解释解题的关键概念和方法。\n\n请按以下步骤帮助我：\n1. 分析题目要求和已知条件\n2. 确定解题思路和方法\n3. 逐步引导解题过程\n4. 总结关键知识点',
    category_id: 'homework-help',
    difficulty: '中级',
    description: '引导式解答作业难题，注重思路培养',
    example_usage: '当遇到不会做的作业题目时使用',
    usage_count: 980,
    is_featured: true,
    tags: [tags[5], tags[1]],
    created_at: '2024-01-16T09:30:00Z',
    updated_at: '2024-01-16T09:30:00Z'
  },
  {
    id: '3',
    title: '考试复习策略',
    content: '我即将参加{考试名称}，距离考试还有{时间}。我的薄弱环节是{具体内容}。请帮我制定一个针对性的复习策略，包括复习重点、时间分配、记忆技巧和应试技巧。\n\n请为我制定：\n1. 详细的复习时间表\n2. 各科目重点内容梳理\n3. 有效的记忆和理解方法\n4. 考试答题技巧和注意事项',
    category_id: 'exam-prep',
    difficulty: '中级',
    description: '制定个性化的考试复习计划',
    example_usage: '考试前1-4周开始使用效果最佳',
    usage_count: 756,
    is_featured: true,
    tags: [tags[3], tags[2], tags[0]],
    created_at: '2024-01-17T10:15:00Z',
    updated_at: '2024-01-17T10:15:00Z'
  },
  {
    id: '4',
    title: '英语口语练习伙伴',
    content: '请扮演一个英语口语练习伙伴，与我进行日常对话练习。请根据我的英语水平（{初级/中级/高级}）调整对话难度，在对话中自然地纠正我的语法错误，并提供更地道的表达方式。\n\n对话主题：{具体主题，如日常生活、工作、旅行等}\n\n请在对话过程中：\n1. 使用适合我水平的词汇和语法\n2. 及时纠正错误并给出正确表达\n3. 提供同义词和更地道的说法\n4. 鼓励我多说多练',
    category_id: 'language-learning',
    difficulty: '中级',
    description: '提供个性化的英语口语练习',
    example_usage: '每天练习15-30分钟，提升口语表达能力',
    usage_count: 642,
    is_featured: false,
    tags: [tags[6]],
    created_at: '2024-01-18T14:20:00Z',
    updated_at: '2024-01-18T14:20:00Z'
  },
  {
    id: '5',
    title: '编程代码调试助手',
    content: '我在编写{编程语言}代码时遇到了问题。代码如下：\n\n```\n{你的代码}\n```\n\n错误信息：{错误信息}\n\n请帮我分析问题所在，并提供解决方案。请不要直接给出修改后的完整代码，而是引导我理解问题的原因和解决思路。\n\n请按以下步骤帮助我：\n1. 分析错误信息的含义\n2. 定位可能的问题代码段\n3. 解释问题产生的原因\n4. 提供解决思路和最佳实践',
    category_id: 'coding-programming',
    difficulty: '高级',
    description: '帮助调试代码问题，培养编程思维',
    example_usage: '遇到编程错误或逻辑问题时使用',
    usage_count: 523,
    is_featured: false,
    tags: [tags[7]],
    created_at: '2024-01-19T16:45:00Z',
    updated_at: '2024-01-19T16:45:00Z'
  }
];

// 获取热门提示词（按使用次数排序）
export const getFeaturedPrompts = (): Prompt[] => {
  return prompts
    .filter(prompt => prompt.is_featured)
    .sort((a, b) => b.usage_count - a.usage_count)
    .slice(0, 6);
};

// 根据分类获取提示词
export const getPromptsByCategory = (categoryId: string): Prompt[] => {
  return prompts.filter(prompt => prompt.category_id === categoryId);
};

// 搜索提示词
export const searchPrompts = (query: string): Prompt[] => {
  const lowercaseQuery = query.toLowerCase();
  return prompts.filter(prompt => 
    prompt.title.toLowerCase().includes(lowercaseQuery) ||
    prompt.description.toLowerCase().includes(lowercaseQuery) ||
    prompt.content.toLowerCase().includes(lowercaseQuery)
  );
};