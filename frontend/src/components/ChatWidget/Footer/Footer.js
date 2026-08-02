import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="app-footer-dark">
      <div className="footer-container">
        
        {/* Top Branding & Contact Strip */}
        <div className="footer-top-row">
          <div className="footer-brand-group">
            <h2>Revenue Lens <span>AI</span></h2>
            <p>Automated Local Data Analysis Powered by Llama 3B Engine</p>
          </div>
          <div className="footer-contact-group">
            <span className="contact-item">support@revenuelens.ai</span>
            <span className="contact-item">Secure Local Instance: v2.4.0</span>
          </div>
        </div>

        <div className="footer-divider"></div>

        {/* Multi-Column Links Section */}
        <div className="footer-columns-grid">
          <div className="footer-col">
            <h4>About Revenue Lens</h4>
            <p className="footer-about-text">
              Empowering enterprises to transform raw dataset folders into interactive executive playbooks and automated insights securely on-device.
            </p>
          </div>

          <div className="footer-col">
            <h4>Pipeline Specs</h4>
            <ul>
              <li><span>Engine:</span> Ollama Llama 3B</li>
              <li><span>Processing:</span> Offline / Local</li>
              <li><span>Latency:</span> &lt; 1.2s avg</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Navigation</h4>
            <ul>
              <li><Link to="/dashboard">Dashboard Pipeline</Link></li>
              <li><Link to="/report_generation">AI Report Generator</Link></li>
              <li><Link to="/chat-rooms">Workspace Chat</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect & Docs</h4>
            <ul>
              <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub Repository</a></li>
              <li><a href="#docs">API Documentation</a></li>
              <li><a href="#privacy">Security Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider-subtle"></div>

        {/* Bottom Copyright & Status Bar */}
        <div className="footer-bottom-row">
          <p>&copy; 2026 Revenue Lens AI. All rights reserved.</p>
          <div className="footer-live-status">
            <span className="status-dot-pulse"></span> Llama 3B Engine Connected
          </div>
          <div className="footer-legal-links">
            <a href="#privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;