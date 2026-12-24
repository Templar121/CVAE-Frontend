import { useState } from 'react';
import ParameterInput from '../components/ParameterInput';
import { encode } from '../api';
import type { PlanetaryParameters, EncodeResponse } from '../types';
import {
  Network,
  AlertCircle,
  Braces,
  BarChart3,
  Layers,
} from 'lucide-react';

export default function LatentSpace() {
  const [params, setParams] = useState<PlanetaryParameters>({
    planet_mass: 1.0,
    planet_temp: 300,
    star_temp: 5800,
    star_radius: 1.0,
    planet_radius: 1.0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EncodeResponse | null>(null);

  const handleEncode = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await encode(params);
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to encode parameters'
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
      <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-cyan-200 text-sm font-medium mb-6 border border-white/20">
            <Layers className="w-4 h-4" />
            <span>Neural Network Analysis</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Latent Space
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              Encoding
            </span>
          </h1>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Visualize how the CVAE encoder maps planetary parameters to a
            compressed latent representation
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden sticky top-24">
                <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-5">
                  <div className="flex items-center space-x-2">
                    <Network className="w-5 h-5 text-white" />
                    <h3 className="text-lg font-semibold text-white">
                      Encoder Input
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-5">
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

                  <button
                    onClick={handleEncode}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-slate-800 to-slate-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-slate-900 hover:to-slate-800 transition-all duration-300 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed shadow-lg"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center space-x-2">
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Encoding...</span>
                      </span>
                    ) : (
                      'Encode to Latent Space'
                    )}
                  </button>

                  {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {result ? (
                <>
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                          <Braces className="w-5 h-5 text-slate-700" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            Latent Vector
                          </h3>
                          <p className="text-sm text-gray-500">
                            Encoded representation of planetary parameters
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Dimension</p>
                        <p className="text-2xl font-bold text-blue-900">
                          {result.latent_dim}
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 max-h-80 overflow-y-auto border border-gray-100">
                      <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-gray-50">
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">
                              Index
                            </th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">
                              Value
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.latent_vector.map((value, index) => (
                            <tr
                              key={index}
                              className="border-b border-gray-100 hover:bg-white"
                            >
                              <td className="py-2.5 px-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-50 rounded-lg text-blue-700 font-mono text-sm">
                                  {index}
                                </span>
                              </td>
                              <td className="py-2.5 px-4 font-mono text-gray-900">
                                {value.toFixed(6)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-blue-700" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Component Visualization
                        </h3>
                        <p className="text-sm text-gray-500">
                          Bar chart representation of latent vector values
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {result.latent_vector.map((value, index) => {
                        const maxAbs = Math.max(
                          ...result.latent_vector.map((v) => Math.abs(v))
                        );
                        const width = (Math.max(Math.abs(value), 0) / Math.max(maxAbs, 1)) * 100;
                        const positiveWidth = value >= 0 ? width : 0;
                        const negativeWidth = value < 0 ? width : 0;

                        return (
                          <div key={index} className="flex items-center space-x-3">
                            <span className="text-xs font-mono text-gray-400 w-10 text-right">
                              #{index}
                            </span>
                            <div className="flex-1 flex items-center space-x-2">
                              <div className="flex-1 h-7 bg-gray-100 rounded overflow-hidden flex justify-end">
                                {negativeWidth > 0 && (
                                  <div
                                    className="h-full bg-gradient-to-l from-red-500 to-red-400"
                                    style={{ width: `${negativeWidth}%` }}
                                  />
                                )}
                              </div>
                              <div className="w-px h-full bg-gray-400" />
                              <div className="flex-1 h-7 bg-gray-100 rounded overflow-hidden">
                                {positiveWidth > 0 && (
                                  <div
                                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-500"
                                    style={{ width: `${positiveWidth}%` }}
                                  />
                                )}
                              </div>
                            </div>
                            <span className="text-xs font-mono text-gray-600 w-16 text-right">
                              {value.toFixed(3)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl border-2 border-dashed border-gray-300 p-16 text-center h-full flex flex-col items-center justify-center min-h-[600px]">
                  <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6">
                    <Network className="w-10 h-10 text-slate-600" />
                  </div>
                  <p className="text-lg text-gray-600 font-medium mb-2">
                    Ready to Encode
                  </p>
                  <p className="text-sm text-gray-500">
                    Configure parameters and click "Encode to Latent Space"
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
