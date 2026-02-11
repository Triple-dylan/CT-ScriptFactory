import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  get isMockMode() {
    return !this.anthropicApiKey || this.anthropicApiKey === 'mock';
  },
  get isDev() {
    return this.nodeEnv === 'development';
  },
};

export default config;
