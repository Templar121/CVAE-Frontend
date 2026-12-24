import {
  BookOpen,
  Target,
  Database,
  Brain,
  Award,
  FileText,
  Layers,
  Zap,
  Download,
} from 'lucide-react';
import { config } from '../config';

export default function Research() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-teal-50 via-blue-50 to-slate-100 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-teal-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 sm:w-[500px] h-80 sm:h-[500px] bg-blue-200/30 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-12 sm:pb-20 text-center">
          <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white rounded-full text-teal-700 text-xs sm:text-sm font-medium mb-4 sm:mb-6 shadow-sm border border-teal-100">
            <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Academic Research</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">
            Research Overview
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed px-4">
            {config.project.title}
          </p>
          <div className="mt-6 sm:mt-8 flex justify-center">
            <a
              href={config.research.thesisPdfUrl || '/thesis.pdf'}
              download="Final_Thesis.pdf"
              className="inline-flex items-center space-x-2.5 px-6 py-3 sm:px-7 sm:py-3.5 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Download Final Thesis (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
              <div className="flex items-center space-x-3 mb-5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Abstract</h2>
              </div>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {config.research.abstract}
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-teal-50 rounded-2xl border border-teal-200 shadow-lg p-6 sm:p-8">
              <div className="flex items-center space-x-3 mb-5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Publication
                </h2>
              </div>
              <p className="text-slate-700 leading-relaxed mb-4 text-sm sm:text-base">
                This work has been published in the prestigious
                23rd OITS International Conference on Information Technology (OCIT)
                held on December 2025
              </p>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-teal-100">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-2 sm:mb-3">
                  Details 
                </p>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 sm:space-y-2">
                  {config.research.publicationVenues.slice(0, 4).map((venue, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span>{venue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 sm:mb-3">
                Methodology
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Core approach and technical implementation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                  <Brain className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">
                  Model Architecture
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {config.research.methodology.architecture}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                  <Layers className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">
                  Training Approach
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {config.research.methodology.training}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                  <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">
                  Sampling Strategies
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {config.research.methodology.sampling}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
              <div className="flex items-center space-x-3 mb-5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <Database className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Dataset</h2>
              </div>
              <p className="text-slate-700 leading-relaxed mb-4 text-sm sm:text-base">
                {config.research.datasetDescription}
              </p>
              <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-2">
                  Data Source
                </p>
                <p className="text-xs sm:text-sm text-slate-600">
                  {config.research.dataSource}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 sm:mb-6">
                Conditioning Parameters
              </h3>
              <div className="space-y-2.5 sm:space-y-3">
                {config.research.conditioningParameters.map((param, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 sm:p-3.5 bg-slate-50 rounded-xl"
                  >
                    <span className="text-xl sm:text-2xl">{param.icon}</span>
                    <span className="text-sm sm:text-base text-slate-700 font-medium">
                      {param.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">Academic Context</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div>
                <p className="text-blue-200 text-xs sm:text-sm uppercase tracking-wide mb-1">
                  Degree
                </p>
                <p className="text-base sm:text-lg font-semibold">
                  {config.institution.shortProgram}
                </p>
              </div>
              <div>
                <p className="text-blue-200 text-xs sm:text-sm uppercase tracking-wide mb-1">
                  Project Type
                </p>
                <p className="text-base sm:text-lg font-semibold">Final Year Thesis</p>
              </div>
              <div>
                <p className="text-blue-200 text-xs sm:text-sm uppercase tracking-wide mb-1">
                  Domain
                </p>
                <p className="text-base sm:text-lg font-semibold">Astrophysics & ML</p>
              </div>
              <div>
                <p className="text-blue-200 text-xs sm:text-sm uppercase tracking-wide mb-1">
                  Year
                </p>
                <p className="text-base sm:text-lg font-semibold">
                  {config.project.year}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
