import {
  Users,
  GraduationCap,
  Building2,
  Mail,
  Linkedin,
  Github,
} from 'lucide-react';
import { config } from '../config';

export default function Team() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-teal-50 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-48 sm:w-64 h-48 sm:h-64 bg-blue-200/50 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-64 sm:w-80 h-64 sm:h-80 bg-teal-200/40 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-12 sm:pb-20 text-center">
          <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white rounded-full text-slate-700 text-xs sm:text-sm font-medium mb-4 sm:mb-6 shadow-sm border border-slate-200">
            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Project Team</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">
            Meet the Team
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed px-4">
            The researchers behind the {config.project.title}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">
              Student Researchers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto px-4">
              Final Year {config.institution.shortProgram} Students working on this thesis project
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-20">
            {config.team.students.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="h-2 sm:h-3 bg-gradient-to-r from-slate-700 via-slate-600 to-teal-600" />
                <div className="p-5 sm:p-8">
                  <div className="flex items-start space-x-4 sm:space-x-6">
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 sm:w-28 sm:h-28 bg-gradient-to-br from-slate-700 to-teal-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
                        {student.image ? (
                          <img
                            src={student.image}
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-white text-2xl sm:text-4xl font-bold">
                            {student.id}
                          </span>
                        )}
                      </div>
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-teal-500 rounded-full flex items-center justify-center border-2 sm:border-4 border-white">
                        <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 mb-1 truncate">
                        {student.name}
                      </h3>
                      <p className="text-sm sm:text-base text-teal-700 font-medium mb-3 sm:mb-4">
                        {config.institution.shortProgram} Student
                      </p>

                      <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                          <span className="truncate">Roll No: {student.rollNo}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{student.department}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2 sm:space-x-3 mt-4 sm:mt-5">
                        <a
                          href={`mailto:${student.email}`}
                          className="p-1.5 sm:p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                        </a>
                        <a
                          href={student.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 sm:p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                        </a>
                        <a
                          href={student.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 sm:p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">
              Project Supervisor
            </h2>
            <p className="text-sm sm:text-base text-slate-600">Academic guidance and mentorship</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-slate-50 to-teal-50 rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="h-3 sm:h-4 bg-gradient-to-r from-slate-800 via-slate-700 to-teal-600" />
              <div className="p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-6 lg:space-x-8">
                  <div className="relative flex-shrink-0">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 bg-gradient-to-br from-slate-800 to-teal-600 rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden">
                      {config.team.supervisor.image ? (
                        <img
                          src={config.team.supervisor.image}
                          alt={config.team.supervisor.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-4xl sm:text-5xl font-bold">
                          {config.team.supervisor.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-8 h-8 sm:w-10 sm:h-10 bg-teal-600 rounded-full flex items-center justify-center border-2 sm:border-4 border-white shadow-lg">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                      {config.team.supervisor.name}
                    </h3>
                    <p className="text-lg sm:text-xl text-teal-700 font-medium mb-4 sm:mb-5">
                      {config.team.supervisor.designation}
                    </p>

                    <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-slate-700 mb-5 sm:mb-6">
                      <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
                        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                        <span className="font-medium">
                          {config.team.supervisor.department}
                        </span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
                        <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                        <span className="font-medium">
                          {config.team.supervisor.university}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {config.team.supervisor.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">
              Institution
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8 mb-6 sm:mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="text-center p-4 sm:p-5 bg-slate-50 rounded-xl">
                <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wide mb-2">
                  University
                </p>
                <p className="text-sm sm:text-lg font-semibold text-slate-900">
                  {config.institution.name}
                </p>
              </div>
              <div className="text-center p-4 sm:p-5 bg-slate-50 rounded-xl">
                <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wide mb-2">
                  Department
                </p>
                <p className="text-sm sm:text-lg font-semibold text-slate-900">
                  {config.institution.shortDepartment}
                </p>
              </div>
              <div className="text-center p-4 sm:p-5 bg-slate-50 rounded-xl">
                <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wide mb-2">
                  Program
                </p>
                <p className="text-sm sm:text-lg font-semibold text-slate-900">
                  {config.institution.shortProgram}
                </p>
              </div>
              <div className="text-center p-4 sm:p-5 bg-slate-50 rounded-xl">
                <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wide mb-2">
                  Session 
                </p>
                <p className="text-sm sm:text-lg font-semibold text-slate-900">
                  {config.project.year}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-100 via-blue-50 to-teal-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
              Acknowledgments
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {config.acknowledgments}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
