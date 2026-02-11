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

const port = config.port;
app.listen(port, '0.0.0.0', () => {
  console.log(`CT Script Factory API running on port ${port}`);
  console.log(`Mock mode: ${config.isMockMode}`);
});
