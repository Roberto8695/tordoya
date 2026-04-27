'use client';

import React, { useState } from 'react';
import { Course } from '@/types/content';
import Link from 'next/link';

interface CourseListProps {
  courses: Course[];
}

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <Link href={`/cursos/${course.id}`}>
      <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
        <div className="h-48 bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center">
          <div className="text-6xl">🎓</div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-semibold">
              {course.category}
            </span>
            <span className="text-gray-500 text-sm">{course.duration}</span>
          </div>

          <h3 className="text-xl font-bold text-blue-900 mb-2">
            {course.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {course.description}
          </p>

          <div className="space-y-2 mb-4">
            {course.features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-2 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-900">
                ${course.price}
              </span>
              <button className="bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                Ver Curso
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

const CourseList = ({ courses }: CourseListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(courses.map(c => c.category)))];

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Nuestros Cursos Especializados
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Elige entre nuestra amplia variedad de cursos en diferentes especialidades de ecografía
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-sky-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-sky-100'
              }`}
            >
              {category === 'all' ? 'Todos' : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link
            href="/cursos"
            className="inline-flex items-center bg-sky-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-700 transition-colors shadow-lg"
          >
            Ver Todos los Cursos
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CourseList;
