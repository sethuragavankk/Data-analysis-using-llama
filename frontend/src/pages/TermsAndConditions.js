import React, { useEffect, useState } from 'react';
import Header from '../components/ChatWidget/Header/Header';
import Footer from '../components/ChatWidget/Footer/Footer';
import './Terms.css';

// Fallback default content so the page never breaks if backend table is empty
const DEFAULT_TERMS = {
  version: '2.4.0',
  effective_date: '2026-01-01',
  introduction: 'Welcome to Revenue Lens AI. By accessing or using our local data intelligence platform powered by Llama 3B, you agree to comply with and be bound by the following terms and conditions.',
  workspace_and_usage_policy: {
    title: '1. Workspace & Usage Policy',
    points: [
      'Users are granted a limited, non-exclusive license to use the Revenue Lens AI workspace for internal analytical business processing.',
      'Account credentials and workspace parameters must be kept confidential; you are fully responsible for all actions executed under your account session.',
      'Automated scraping, reverse engineering, or unauthorized extraction of the application architecture is strictly prohibited.'
    ]
  },
  data_upload_and_processing_policy: {
    title: '2. Data Upload & Processing Policy',
    points: [
      'All uploaded datasets are processed locally through your device configuration and connected Ollama Llama 3B engine.',
      'You retain absolute ownership and intellectual property rights over all raw folders and dataset files uploaded into the system pipeline.',
      'Ensure that uploaded data does not violate local privacy frameworks, copyright laws, or contain malicious scripts.'
    ]
  },
  payments_and_credits_policy: {
    title: '3. Payments & Credits Policy',
    points: [
      'Subscription and feature credits are billed securely via authorized payment gateways.',
      'All purchased analytical tiers and generation quotas are non-refundable unless explicitly specified under enterprise service agreements.',
      'Failure to maintain active billing standing may result in temporary limitation of advanced report compilation features.'
    ]
  },
  transform_and_report_policy: {
    title: '4. Transform & Automated Report Policy',
    points: [
      'AI-generated insights, queries, and reports are compiled dynamically using local LLM probabilistic inference.',
      'While Llama 3B aims for high accuracy, users are advised to verify critical financial, revenue, and analytical summaries prior to official corporate auditing.',
      'Revenue Lens AI accepts no liability for business decisions derived directly from unverified automated model outputs.'
    ]
  },
  rescheduling_and_cancellation_policy: {
    title: '5. Account Cancellation & Termination',
    points: [
      'You may terminate your workspace subscription at any time through your billing management portal.',
      'Upon termination, local cached files and workspace request histories will be cleared according to our standard data retention protocol.',
      'We reserve the right to suspend accounts immediately if unusual security breaches or malicious script executions are detected.'
    ]
  },
  privacy_and_security_policy: {
    title: '6. Privacy & Security Policy',
    points: [
      'We prioritize local data confidentiality by executing model inference locally via Ollama infrastructure.',
      'Session tokens and authentication credentials are encrypted and stored safely within standard browser local storage limits.',
      'We do not sell, rent, or trade your analytical source code or enterprise dataset elements to third-party entities.'
    ]
  },
  general_terms: {
    title: '7. General Provisions',
    points: [
      'We reserve the right to modify, update, or revise these terms and conditions at any time with prior notice provided via system dashboard notifications.',
      'Continued utilization of the platform following version updates constitutes formal acceptance of the modified stipulations.',
      'For support queries, direct correspondence to our designated technical administration team.'
    ]
  },
  footer_text: 'Revenue Lens AI is an independent data analysis utility optimized for local Ollama and Llama 3B integration frameworks.'
};

const TermsAndConditions = () => {
  const [terms, setTerms] = useState(DEFAULT_TERMS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/legal/terms');
        const data = await res.json();
        
        // If backend responds successfully with terms data, use it; otherwise fallback smoothly
        if (res.ok && data.success && data.terms) {
          setTerms(data.terms);
        }
      } catch (e) {
        // Silently catch network or server errors and fallback to default mock terms
        console.warn('Backend legal terms endpoint unavailable. Loading default fallback view.');
      } finally {
        setLoading(false);
      }
    };

    fetchTerms();
  }, []);

  if (loading) return <div style={{ padding: '24px', textAlign: 'center' }}>Loading terms...</div>;
  if (!terms) return null;

  const sections = [
    terms.workspace_and_usage_policy,
    terms.data_upload_and_processing_policy,
    terms.payments_and_credits_policy,
    terms.transform_and_report_policy,
    terms.rescheduling_and_cancellation_policy,
    terms.privacy_and_security_policy,
    terms.general_terms,
  ].filter(Boolean);

  return (
    <div className="dashboard-layout">
      {/* Reusable Pro Header */}
      <Header />

      <div className="terms-page">
        <div className="terms-card">
          <div className="terms-header">
            <div className="terms-title-row">
              <h1 className="terms-title">Terms &amp; Conditions</h1>
              <span className="terms-version">
                Version {terms.version} · Effective{' '}
                {terms.effective_date &&
                  new Date(terms.effective_date).toLocaleDateString()}
              </span>
            </div>
            <p className="terms-intro">{terms.introduction}</p>
          </div>

          {sections.map((section, idx) => (
            <section key={idx} className="terms-section">
              <h2 className="terms-section-title">{section.title}</h2>
              <ul className="terms-list">
                {section.points?.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </section>
          ))}

          {terms.footer_text && (
            <p className="terms-footer">{terms.footer_text}</p>
          )}
        </div>
      </div>

      {/* Reusable Dark Footer */}
      <Footer />
    </div>
  );
};

export default TermsAndConditions;