import dotenv from 'dotenv';
dotenv.config();

const corsOriginEnv = process.env.CORS_ORIGIN || '*';
const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  corsOrigin: corsOriginEnv === '*' ? '*' : corsOriginEnv.split(',').map((o) => o.trim()),
  get isMockMode() {
    return !this.anthropicApiKey || this.anthropicApiKey === 'mock';
  },
  get isDev() {
    return this.nodeEnv === 'development';
  },
};

export default config;
