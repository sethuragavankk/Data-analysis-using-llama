import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/ChatWidget/Header/Header';
import Footer from '../components/ChatWidget/Footer/Footer';
import ChatWidget from '../components/ChatWidget/ChatWidget';
import './Dashboard.css';

const Dashboard = ({ onLogout }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [transformMode, setTransformMode] = useState('automatic');
  const [manualBid, setManualBid] = useState('');
  const [myManualRequests, setMyManualRequests] = useState([]);
  const [myAutoTransforms, setMyAutoTransforms] = useState([]);
  const [showMyRequestsPanel, setShowMyRequestsPanel] = useState(false);
  const [pipelineStatus, setPipelineStatus] = useState('Idle - Waiting for dataset');
  const navigate = useNavigate();

  const handleFolderChange = (event) => { 
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
    if (files.length > 0) {
      setPipelineStatus(`${files.length} files loaded & indexed`);
    }
  };
  
  const handleAutomaticTransform = async () => { 
    setIsUploading(true);
    setPipelineStatus('Llama 3B scanning dataset architecture...');
    setTimeout(() => {
      setPipelineStatus('Automatic structural mapping complete.');
      setIsUploading(false);
      setMyAutoTransforms(prev => [...prev, { id: Date.now(), time: new Date().toLocaleTimeString() }]);
    }, 2500);
  };

  const handleFolderUpload = async () => { 
    setIsUploading(true);
    setPipelineStatus(`Executing custom prompt: "${manualBid || 'Default analysis'}"`);
    setTimeout(() => {
      setPipelineStatus('Custom prompt analysis compiled successfully.');
      setIsUploading(false);
      setMyManualRequests(prev => [...prev, { id: `REQ-${Math.floor(Math.random()*900+100)}`, status: 'Completed', time: new Date().toLocaleTimeString() }]);
    }, 2500);
  };

  const handleChatClick = () => { navigate('/chat-rooms'); };

  return (
    <div className="dashboard-layout">
      <Header 
        myManualRequestsCount={myManualRequests.length} 
        onOpenRequests={() => setShowMyRequestsPanel(true)} 
        onLogout={onLogout} 
      />

      <main className="dashboard-wrapper">
        
        {/* Top Interactive Status Banner */}
        {/* <div className="ai-status-banner">
          <div className="pulse-dot-wrapper">
            <span className="live-pulse"></span>
          </div>
          <div className="banner-text">
            <strong>System Engine Status:</strong> <span className="status-highlight">{pipelineStatus}</span>
          </div>
          <div className="banner-badge">Local LLM Active</div>
        </div> */}

        {/* Metric Cards Grid */}
        <div className="metrics-grid">
          <div className="metric-card interactive-card">
            <div className="metric-icon blue-glow">📁</div>
            <div className="metric-info">
              <h3>Files Loaded</h3>
              <p>{selectedFiles.length} <span className="sub-text">Datasets</span></p>
            </div>
          </div>
          <div className="metric-card interactive-card">
            <div className="metric-icon purple-glow">⚡</div>
            <div className="metric-info">
              <h3>Active Engine</h3>
              <p>Llama 3B <span className="sub-text">Optimized</span></p>
            </div>
          </div>
          <div className="metric-card interactive-card">
            <div className="metric-icon teal-glow">📊</div>
            <div className="metric-info">
              <h3>Auto-Transforms</h3>
              <p>{myAutoTransforms.length} <span className="sub-text">Compiled</span></p>
            </div>
          </div>
        </div>

        {/* Conditional Manual Requests Panel */}
        {showMyRequestsPanel && (
          <section className="dashboard-section panel-shadow animate-fade">
            <div className="panel-header-row">
              <h2>📋 My Manual Processing Requests</h2>
              <button className="btn-close-subtle" onClick={() => setShowMyRequestsPanel(false)}>✕ Close</button>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {myManualRequests.length === 0 ? (
                    <tr><td colSpan="3" className="text-center empty-state">No manual custom jobs executed yet.</td></tr>
                  ) : (
                    myManualRequests.map((req, idx) => (
                      <tr key={idx}>
                        <td><code>{req.id}</code></td>
                        <td><span className="status-pill success">{req.status}</span></td>
                        <td>{req.time}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Core Functionality Grid */}
        <div className="dashboard-content">
          
          {/* Upload & Transform Section */}
          <section className="dashboard-section card-hover-effect">
            <div className="section-title-wrapper">
              <div className="title-with-icon">
                <span className="section-emoji">⚙️</span>
                <h2>Data Pipeline Setup</h2>
              </div>
              <span className="tag step-tag">Step 1</span>
            </div>
            
            <div className="mode-toggle">
              <button 
                className={`mode-tab ${transformMode === 'automatic' ? 'active' : ''}`} 
                onClick={() => setTransformMode('automatic')}
              >
                🤖 Automatic Pipeline
              </button>
              <button 
                className={`mode-tab ${transformMode === 'manual' ? 'active' : ''}`} 
                onClick={() => setTransformMode('manual')}
              >
                ✍️ Manual Prompting
              </button>
            </div>
            
            <div className="file-upload-zone">
              <div className="upload-icon-animated">📁</div>
              <input type="file" multiple webkitdirectory="true" onChange={handleFolderChange} className="file-input" />
              <p className="upload-text">Drag and drop your dataset folder here, or <span className="highlight-text">browse files</span></p>
              <p className="upload-subtext">Supports CSV, JSON, Excel, and structured directory dumps</p>
              
              {selectedFiles.length > 0 && (
                <div className="files-summary-tray animate-fade">
                  <span>✅ <strong>{selectedFiles.length} files</strong> loaded and ready for analysis</span>
                </div>
              )}
            </div>

            {transformMode === 'manual' && (
              <div className="manual-input-container animate-fade">
                <label className="input-label">Custom Llama 3B Instructions:</label>
                <div className="input-with-hint">
                  <input 
                    type="text" 
                    value={manualBid} 
                    onChange={(e) => setManualBid(e.target.value)} 
                    placeholder="e.g., Focus specifically on Q3 revenue variance and anomalies..."
                    className="text-input"
                  />
                </div>
              </div>
            )}

            <button 
              className={`btn-primary-full ${isUploading ? 'loading-pulse' : ''}`} 
              onClick={transformMode === 'automatic' ? handleAutomaticTransform : handleFolderUpload}
              disabled={isUploading}
            >
              {isUploading ? (
                <span className="loading-content">
                  <span className="spinner-small"></span> Processing through Llama 3B...
                </span>
              ) : (
                '🚀 Execute Data Transformation'
              )}
            </button>
          </section>

          {/* AI Report Generation Section */}
          <section className="dashboard-section card-hover-effect report-card-bg">
            <div className="section-title-wrapper">
              <div className="title-with-icon">
                <span className="section-emoji">📈</span>
                <h2>Automated Insight Generation</h2>
              </div>
              <span className="tag ai-tag">✨ Llama 3B Powered</span>
            </div>
            
            <p className="section-desc">
              Transform raw structured data folders instantly into comprehensive executive summaries, visual distribution metrics, and predictive business playbook strategies.
            </p>

            <div className="feature-bullets">
              <div className="bullet-item">✓ Instant multi-file data synthesis</div>
              <div className="bullet-item">✓ Local, secure offline LLM execution</div>
              <div className="bullet-item">✓ Exportable executive reporting sheets</div>
            </div>

            <div className="report-action-box">
              <div className="preview-indicator">
                <span className="dot-indicator"></span> Ready to compile report output
              </div>
              <button className="btn-primary-full gradient-glow-btn" onClick={() => navigate('/report_generation')}>
                ✨ Generate AI Report Now
              </button>
            </div>
          </section>

        </div>

        {/* Chat Widget & Floating Action */}
        <ChatWidget />
        <button className="chat-icon-btn floating-bounce" onClick={handleChatClick} title="Open Chat Rooms">
          💬
        </button>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;