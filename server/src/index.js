import express from 'express';
import cors from 'cors';
import config from './config.js';
import scriptsRouter from './routes/scripts.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.use('/api', scriptsRouter);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`CT Script Factory API running on port ${config.port}`);
  console.log(`Mock mode: ${config.isMockMode}`);
});
