import React from 'react';
import { BookOpen, Target, Users, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              关于提示词字典
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
              我们致力于为学生和教育工作者提供最实用的AI提示词资源，
              <br className="hidden md:block" />
              让AI成为每个人的学习伙伴
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                我们的使命
              </h2>
              <p className="text-xl text-gray-600">
                让每个学习者都能充分利用AI的力量，提升学习效率和质量
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">学习效率</h3>
                <p className="text-gray-600">通过精心设计的提示词模板，帮助学生更高效地与AI互动</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">精准定位</h3>
                <p className="text-gray-600">针对不同学习场景，提供专业化的提示词解决方案</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">社区驱动</h3>
                <p className="text-gray-600">汇聚教育工作者和学习者的智慧，共同完善提示词库</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">持续创新</h3>
                <p className="text-gray-600">紧跟AI技术发展，不断优化和更新提示词内容</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                平台特色
              </h2>
              <p className="text-xl text-gray-600">
                为什么选择我们的提示词字典
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 font-bold text-lg">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      精心分类整理
                    </h3>
                    <p className="text-gray-600">
                      按照学习场景和学科领域进行科学分类，让你快速找到所需的提示词模板。
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary-600 font-bold text-lg">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      实用性导向
                    </h3>
                    <p className="text-gray-600">
                      每个提示词都经过实际测试和优化，确保在真实学习场景中的有效性。
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-600 font-bold text-lg">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      持续更新
                    </h3>
                    <p className="text-gray-600">
                      根据用户反馈和AI技术发展，定期更新和完善提示词内容。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    数据统计
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-3xl font-bold text-primary-600 mb-2">150+</div>
                      <div className="text-gray-600">精选提示词</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-secondary-600 mb-2">8</div>
                      <div className="text-gray-600">学习分类</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-yellow-600 mb-2">10K+</div>
                      <div className="text-gray-600">使用次数</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
                      <div className="text-gray-600">用户满意度</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              开始你的AI学习之旅
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              立即探索我们的提示词库，让AI成为你最好的学习伙伴
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="/"
                className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                开始探索
              </a>
              <a
                href="/category/study-methods"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-3 rounded-xl font-semibold border border-white/20 transition-all"
              >
                学习方法
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;