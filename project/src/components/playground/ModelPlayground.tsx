import React, { useState } from 'react';
import { Send, Copy, Download, RotateCcw, Settings, Zap } from 'lucide-react';

interface ModelResponse {
  model: string;
  response: string;
  tokens: number;
  cost: number;
  responseTime: number;
}

export const ModelPlayground: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState<ModelResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedModels, setSelectedModels] = useState(['gpt-4', 'claude-3', 'gemini-1.5']);
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(150);

  const models = [
    { id: 'gpt-4', name: 'GPT-4', color: 'bg-green-500' },
    { id: 'claude-3', name: 'Claude-3', color: 'bg-orange-500' },
    { id: 'gemini-1.5', name: 'Gemini 1.5', color: 'bg-blue-500' }
  ];

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    // Simulate API calls to different models
    const mockResponses: ModelResponse[] = selectedModels.map(modelId => ({
      model: modelId,
      response: `This is a simulated response from ${modelId} for the prompt: "${prompt.substring(0, 50)}..."`,
      tokens: Math.floor(Math.random() * 100) + 50,
      cost: Math.random() * 0.01,
      responseTime: Math.floor(Math.random() * 2000) + 500
    }));

    setTimeout(() => {
      setResponses(mockResponses);
      setLoading(false);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const exportResults = () => {
    const data = {
      prompt,
      timestamp: new Date().toISOString(),
      settings: { temperature, maxTokens },
      responses
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompt-comparison.json';
    a.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Model Playground</h1>
        <p className="text-gray-600">Test your prompts across different AI models and compare results</p>
      </div>

      {/* Settings Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Settings className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Configuration</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Models</label>
            <div className="space-y-2">
              {models.map(model => (
                <label key={model.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedModels.includes(model.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedModels([...selectedModels, model.id]);
                      } else {
                        setSelectedModels(selectedModels.filter(id => id !== model.id));
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{model.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Temperature: {temperature}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Focused</span>
              <span>Creative</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Tokens: {maxTokens}
            </label>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Prompt Input */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Prompt</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here... Try something like 'Explain quantum computing in simple terms' or 'Write a creative story about a robot learning to paint'"
          className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Zap className="w-4 h-4" />
            <span>Estimated cost: $0.01 - $0.05</span>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => {
                setPrompt('');
                setResponses([]);
              }}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !prompt.trim() || selectedModels.length === 0}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Testing...' : 'Test Prompt'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {responses.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Results</h2>
            <button
              onClick={exportResults}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export Results</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {responses.map((response, index) => {
              const model = models.find(m => m.id === response.model);
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${model?.color}`}></div>
                      <h3 className="font-semibold text-gray-900">{model?.name}</h3>
                    </div>
                    <button
                      onClick={() => copyToClipboard(response.response)}
                      className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-800 leading-relaxed">{response.response}</p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
                    <div>
                      <div className="font-medium">Tokens</div>
                      <div>{response.tokens}</div>
                    </div>
                    <div>
                      <div className="font-medium">Cost</div>
                      <div>${response.cost.toFixed(4)}</div>
                    </div>
                    <div>
                      <div className="font-medium">Time</div>
                      <div>{response.responseTime}ms</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Insights */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3">💡 Comparison Insights</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p>• GPT-4 tends to provide more detailed explanations</p>
              <p>• Claude-3 excels at maintaining context and nuanced responses</p>
              <p>• Gemini 1.5 offers good balance between creativity and accuracy</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};