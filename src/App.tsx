import { useState } from 'react';
import { healthTopics } from './data/healthTopics';
import MindMapView from './components/MindMapView';
import ListView from './components/ListView';
import './App.css';

type ViewMode = 'mindmap' | 'list';
type LayoutType = 'top-down' | 'left-right';

function App() {
  const [selectedTopicId, setSelectedTopicId] = useState('default');
  const [viewMode, setViewMode] = useState<ViewMode>('mindmap');
  const [layoutType, setLayoutType] = useState<LayoutType>('top-down');

  // Get the current topic
  const currentTopic = healthTopics.find((t) => t.id === selectedTopicId) || healthTopics[0];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">🌟 Longevity & Wellness Mind Map Navigator</h1>
        <p className="app-subtitle">Explore health topics through interactive visualizations</p>
      </header>

      {/* Controls */}
      <div className="controls-container">
        {/* Topic Selector */}
        <div className="control-group">
          <label htmlFor="topic-selector" className="control-label">
            Select Health Topic:
          </label>
          <select
            id="topic-selector"
            className="control-select"
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
          >
            {healthTopics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="control-group">
          <label className="control-label">View Mode:</label>
          <div className="button-group">
            <button
              className={`control-button ${viewMode === 'mindmap' ? 'active' : ''}`}
              onClick={() => setViewMode('mindmap')}
            >
              🗺️ Mind Map
            </button>
            <button
              className={`control-button ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              📋 List View
            </button>
          </div>
        </div>

        {/* Layout Selector (only for Mind Map) */}
        {viewMode === 'mindmap' && (
          <div className="control-group">
            <label htmlFor="layout-selector" className="control-label">
              Layout:
            </label>
            <select
              id="layout-selector"
              className="control-select"
              value={layoutType}
              onChange={(e) => setLayoutType(e.target.value as LayoutType)}
            >
              <option value="top-down">Top-Down (Staggered)</option>
              <option value="left-right">Left-to-Right (Aligned)</option>
            </select>
          </div>
        )}
      </div>

      {/* Legend for Mind Map */}
      {viewMode === 'mindmap' && (
        <div className="legend-container">
          <span className="legend-title">Color Legend:</span>
          <div className="legend-items">
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#caffbf' }}></div>
              <span>Diet & Nutrition</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#ffd6a5' }}></div>
              <span>Exercise & Movement</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#9bf6ff' }}></div>
              <span>Mental Health</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#a8dadc' }}></div>
              <span>General/Other</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="main-content">
        {viewMode === 'mindmap' ? (
          <MindMapView
            key={`${selectedTopicId}-${layoutType}`}
            htmlContent={currentTopic.htmlContent}
            topicName={currentTopic.name}
            layoutType={layoutType}
          />
        ) : (
          <ListView
            htmlContent={currentTopic.htmlContent}
            topicName={currentTopic.name}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          💡 This tool provides evidence-based health information for educational purposes.
          Always consult healthcare professionals for personalized medical advice.
        </p>
      </footer>
    </div>
  );
}

export default App;
