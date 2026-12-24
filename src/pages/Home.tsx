import { useState } from 'react';
import ParameterInput from '../components/ParameterInput';
import SpectrumChart from '../components/SpectrumChart';
import { generateSpectrum } from '../api';
import type { PlanetaryParameters, GenerateSpectrumResponse } from '../types';
import {
  FlaskConical,
  AlertCircle,
  Sparkles,
  Zap,
  Atom,
  Target,
} from 'lucide-react';
import { config } from '../config';

export default function Home() {
  const [params, setParams] = useState<PlanetaryParameters>({
    planet_mass: 1.0,
    planet_temp: 300,
    star_temp: 5800,
    star_radius: 1.0,
    planet_radius: 1.0,
  });

  const [sampling, setSampling] = useState<'deterministic' | 'stochastic'>(
    'deterministic'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateSpectrumResponse | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await generateSpectrum({ ...params, sampling });
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to generate spectrum'
      );
    } finally {
      setLoading(false);
    }
  };

  const updateParam = (key: keyof PlanetaryParameters, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-blue-100 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 sm:w-96 h-64 sm:h-96 bg-blue-200/40 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-20 -left-20 w-64 sm:w-96 h-64 sm:h-96 bg-teal-200/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-32">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white rounded-full text-slate-700 text-xs sm:text-sm font-medium mb-4 sm:mb-6 border border-slate-200 shadow-sm">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{config.project.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight px-4">
              CVAE for Exoplanetary
              <br />
              <span className="text-gradient">Radiance Spectral Modelling</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-4">
              {config.project.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-600 px-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700" />
                <span>Fast Generation</span>
              </div>
              <div className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block" />
              <div className="flex items-center space-x-2">
                <Atom className="w-4 h-4 sm:w-5 sm:h-5 text-teal-700" />
                <span>Auto Encoders</span>
              </div>
              <div className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block" />
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 sm:w-5 sm:h-5 text-blue-800" />
                <span>Scientific Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
              Interactive Demo
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
              Configure planetary parameters and generate synthetic transmission
              spectra using our CVAE model
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-4 sm:px-6 py-4 sm:py-5">
                  <div className="flex items-center space-x-2">
                    <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      Parameters
                    </h3>
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                  <ParameterInput
                    label="Planet Mass"
                    value={params.planet_mass}
                    onChange={(v) => updateParam('planet_mass', v)}
                    unit="M⊕"
                    min={0.1}
                  />
                  <ParameterInput
                    label="Planet Temperature"
                    value={params.planet_temp}
                    onChange={(v) => updateParam('planet_temp', v)}
                    unit="K"
                    min={0}
                  />
                  <ParameterInput
                    label="Star Temperature"
                    value={params.star_temp}
                    onChange={(v) => updateParam('star_temp', v)}
                    unit="K"
                    min={0}
                  />
                  <ParameterInput
                    label="Star Radius"
                    value={params.star_radius}
                    onChange={(v) => updateParam('star_radius', v)}
                    unit="R☉"
                    min={0.1}
                  />
                  <ParameterInput
                    label="Planet Radius"
                    value={params.planet_radius}
                    onChange={(v) => updateParam('planet_radius', v)}
                    unit="R⊕"
                    min={0.1}
                  />

                  <div className="pt-2">
                    <label className="text-sm font-semibold text-slate-700 mb-3 block">
                      Sampling Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <button
                        onClick={() => setSampling('deterministic')}
                        className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                          sampling === 'deterministic'
                            ? 'bg-slate-800 text-white shadow-lg'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Deterministic
                      </button>
                      <button
                        onClick={() => setSampling('stochastic')}
                        className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                          sampling === 'stochastic'
                            ? 'bg-slate-800 text-white shadow-lg'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Stochastic
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {sampling === 'deterministic'
                        ? 'Uses mean latent vector for consistent output'
                        : 'Samples from latent distribution for varied output'}
                    </p>
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-slate-800 to-slate-700 text-white py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold hover:from-slate-900 hover:to-slate-800 transition-all duration-300 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center space-x-2">
                        <svg className="animate-spin w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Generating...</span>
                      </span>
                    ) : (
                      'Generate Spectrum'
                    )}
                  </button>

                  {error && (
                    <div className="mt-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-2 sm:space-x-3">
                      <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-red-800">{error}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {result ? (
                <>
                  <SpectrumChart data={result.spectrum} />

                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-white rounded-xl border border-slate-200 shadow p-4 sm:p-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                        Latent Dimension
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {result.latent_dim}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 shadow p-4 sm:p-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                        Sampling Mode
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-slate-900 capitalize">
                        {result.sampling.startsWith('d') ? 'D' : 'S'}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 shadow p-4 sm:p-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                        Spectrum Length
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {result.spectrum.length}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-2xl border-2 border-dashed border-slate-300 p-8 sm:p-16 text-center h-full flex flex-col items-center justify-center min-h-[300px] sm:min-h-[500px]">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                    <FlaskConical className="w-8 h-8 sm:w-10 sm:h-10 text-slate-600" />
                  </div>
                  <p className="text-base sm:text-lg text-slate-600 font-medium mb-2">
                    Ready to Generate
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Configure parameters and click "Generate Spectrum"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
