import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import PromptInput from './components/PromptInput';
import ResponseCard from './components/ResponseCard';
import ComparisonChart from './components/ComparisonChart';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';
import { generatePromptResponse, getHistory, getFavorites, toggleFavorite } from './api';

function App() {
  const models = ["Google Gemini", "Cohere", "OpenRouter"];

  // Theme state
  const [isDark, setIsDark] = useState(true);
  
  // Existing states
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState({ 
    "Google Gemini": "", 
    "Cohere": "", 
    "OpenRouter": "" 
  });
  
  // Metrics state
  const [metrics, setMetrics] = useState({
    "Google Gemini": null,
    "Cohere": null,
    "OpenRouter": null
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken'));
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail'));
  const [history, setHistory] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [currentResponseId, setCurrentResponseId] = useState(null);
  const [currentIsFavorite, setCurrentIsFavorite] = useState(false);
  
  // Sidebar toggle for mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Image upload state
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState(null);

  const fetchHistory = async () => {
    if (authToken) {
      try {
        const historyData = showFavorites 
          ? await getFavorites(authToken)
          : await getHistory(authToken);
        setHistory(historyData);
      } catch (error) {
        console.error("Failed to fetch history:", error);
        if (error.message.includes("403")) {
          handleLogout();
        }
      }
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [authToken, showFavorites]);

  // Apply theme to body
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const handleLoginSuccess = (token, email) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userEmail', email);
    setAuthToken(token);
    setUserEmail(email);
    setIsLoginModalOpen(false);
  };
  
  const handleSignupSuccess = () => {
    setIsSignupModalOpen(false);
    setIsLoginModalOpen(true);
  };
  
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    setAuthToken(null);
    setUserEmail('');
    setHistory([]);
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || !authToken) {
      if (!authToken) alert("Please log in to generate responses.");
      return;
    }
    setIsLoading(true);
    setResponses({ "Google Gemini": "", "Cohere": "", "OpenRouter": "" });
    setMetrics({ "Google Gemini": null, "Cohere": null, "OpenRouter": null });

    try {
      const data = await generatePromptResponse(prompt, authToken);
      
      // Set responses
      setResponses({
        "Google Gemini": data.geminiResponse,
        "Cohere": data.cohereResponse,
        "OpenRouter": data.openRouterResponse,
      });
      
      // Set metrics
      setMetrics({
        "Google Gemini": {
          responseTime: data.geminiResponseTime,
          wordCount: data.geminiWordCount,
          charCount: data.geminiCharCount
        },
        "Cohere": {
          responseTime: data.cohereResponseTime,
          wordCount: data.cohereWordCount,
          charCount: data.cohereCharCount
        },
        "OpenRouter": {
          responseTime: data.openRouterResponseTime,
          wordCount: data.openRouterWordCount,
          charCount: data.openRouterCharCount
        }
      });
      
      // Store current response ID and favorite status
      setCurrentResponseId(data.id);
      setCurrentIsFavorite(data.isFavorite || false);
      
      await fetchHistory();
    } catch (error) {
      console.error("Failed to generate response:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistoryItemClick = (clickedPrompt) => {
    setPrompt(clickedPrompt);
    setIsSidebarOpen(false); // Close sidebar on mobile after selecting
  };

  // Toggle favorite
  const handleToggleFavorite = async (responseId) => {
    try {
      const result = await toggleFavorite(responseId, authToken);
      setCurrentIsFavorite(result.isFavorite);
      await fetchHistory();
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  // Theme toggle
  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  // Image upload handler
  const handleImageSelect = (file, preview) => {
    setUploadedImage(file);
    setUploadedImagePreview(preview);
  };

  // Show favorites filter
  const handleShowFavorites = (show) => {
    setShowFavorites(show);
  };

  const handleOpenLoginModal = () => setIsLoginModalOpen(true);
  const handleCloseLoginModal = () => setIsLoginModalOpen(false);
  const handleOpenSignupModal = () => setIsSignupModalOpen(true);
  const handleCloseSignupModal = () => setIsSignupModalOpen(false);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-900 text-white' 
        : 'bg-gray-50 text-gray-900'
    }`}>
      <Navbar 
        onLoginClick={handleOpenLoginModal} 
        onSignupClick={handleOpenSignupModal} 
        authToken={authToken}
        userEmail={userEmail}
        onLogout={handleLogout}
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} // For mobile menu
      />
      
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar - Responsive with mobile overlay */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-30 
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <Sidebar 
            history={history} 
            onHistoryItemClick={handleHistoryItemClick}
            onShowFavorites={handleShowFavorites}
            isDark={isDark}
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        {/* Main Content - Responsive */}
        <main className={`flex-1 overflow-y-auto ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}>
          <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8"> 
            {/* Prompt Input */}
            <PromptInput 
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              onImageSelect={handleImageSelect}
              isDark={isDark}
            />
            
            {/* Response Cards - Fully Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6">
              {models.map(model => (
                <ResponseCard 
                  key={model} 
                  modelName={model} 
                  response={responses[model]} 
                  isLoading={isLoading}
                  metrics={metrics[model]}
                  responseId={currentResponseId}
                  isFavorite={currentIsFavorite}
                  onToggleFavorite={handleToggleFavorite}
                  isDark={isDark}
                />
              ))}
            </div>
            
            {/* Comparison Chart - Responsive */}
            {metrics["Google Gemini"] && (
              <div className="mt-4 sm:mt-6">
                <ComparisonChart 
                  geminiMetrics={metrics["Google Gemini"]}
                  cohereMetrics={metrics["Cohere"]}
                  openRouterMetrics={metrics["OpenRouter"]}
                  isDark={isDark}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={handleCloseLoginModal} 
        onLoginSuccess={handleLoginSuccess}
        isDark={isDark}
      />
      <SignupModal 
        isOpen={isSignupModalOpen} 
        onClose={handleCloseSignupModal} 
        onSignupSuccess={handleSignupSuccess}
        isDark={isDark}
      />
    </div>
  );
}

export default App;