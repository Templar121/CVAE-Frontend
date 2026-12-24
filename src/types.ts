export interface PlanetaryParameters {
  planet_mass: number;
  planet_temp: number;
  star_temp: number;
  star_radius: number;
  planet_radius: number;
}

export type SamplingMode = 'deterministic' | 'stochastic';

export interface GenerateSpectrumRequest extends PlanetaryParameters {
  sampling: SamplingMode;
}

export interface GenerateSpectrumResponse {
  spectrum: number[];
  latent_dim: number;
  sampling: SamplingMode;
}

export interface EncodeRequest extends PlanetaryParameters {
  sampling?: SamplingMode;
}

export interface EncodeResponse {
  latent_vector: number[];
  latent_dim: number;
}

export interface ModelInfoResponse {
  model: string;
  latent_dim: number;
  input_features: string[];
  output_dim: number;
  conditioning: string;
  training_habitability_supervision: boolean;
}

export interface HealthResponse {
  status: 'ok';
}

export type ApiMode = 'deterministic' | 'stochastic';
