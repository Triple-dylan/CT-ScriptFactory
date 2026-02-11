import { useState, useEffect } from 'react';
import { generateScripts, checkHealth } from '../api/scriptApi.js';
import { loadPersonality, loadSettings } from '../components/SettingsPage.jsx';

export default function useGenerateScripts() {
  const [params, setParams] = useState({
    length: 60,
    category: 'Business Acquisition',
    hookStyle: 'Curiosity',
    tone: 'Educational',
    topic: '',
  });
  const [scripts, setScripts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isMockMode, setIsMockMode] = useState(false);

  useEffect(() => {
    checkHealth()
      .then((data) => setIsMockMode(data.mockMode))
      .catch(() => {});
  }, []);

  async function generate() {
    if (!params.topic.trim()) {
      setError('Please enter a topic');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const personality = loadPersonality();
      const settings = loadSettings();
      const requestParams = {
        ...params,
        personality,
        model: settings.model,
        variantCount: settings.variantCount,
        creativity: settings.creativity,
      };
      const data = await generateScripts(requestParams);
      setScripts(data.scripts);
      setIsMockMode(data.isMockMode);
      return data.scripts;
    } catch (err) {
      setError(err.message || 'Generation failed. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { params, setParams, scripts, loading, error, isMockMode, generate };
}
