
import React, { useState, useCallback } from 'react';
import type { AnalysisResult, ImageData } from './types';
import { analyzeContent } from './services/geminiService';
import InputPanel from './components/InputPanel';
import ResultPanel from './components/ResultPanel';
import { LogoIcon } from './components/icons';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [image, setImage] = useState<ImageData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!inputText.trim() && !image) {
      setError('分析する文章または画像を入力してください。');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeContent(inputText, image);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('分析中にエラーが発生しました。しばらくしてからもう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  }, [inputText, image]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center">
          <LogoIcon className="h-8 w-8 text-cyan-600" />
          <h1 className="ml-3 text-2xl font-bold text-gray-800 tracking-tight">
            リーディングスキル (RS) 分析ツール
          </h1>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            inputText={inputText}
            setInputText={setInputText}
            image={image}
            setImage={setImage}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
          <ResultPanel
            result={analysisResult}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>

      <footer className="text-center py-6 mt-8 text-sm text-gray-500">
        <p>&copy; 2024 リーディングスキル分析ツール. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
