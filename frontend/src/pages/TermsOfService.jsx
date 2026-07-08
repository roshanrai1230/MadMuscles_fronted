import React, { useState, useEffect } from 'react';

export default function TermsOfService() {
  const [policyHtml, setPolicyHtml] = useState(null);
  const [pageWidth, setPageWidth] = useState(50); // Default to 50% for this page

  useEffect(() => {
    const savedHtml = localStorage.getItem('termsOfServiceHtml');
    if (savedHtml) {
      setPolicyHtml(savedHtml);
    }
    
    const savedWidth = localStorage.getItem('termsOfServiceWidth');
    if (savedWidth) {
      setPageWidth(Number(savedWidth));
    }
  }, []);

  const renderDefaultContent = () => {
    return (
      <>
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase tracking-wide">
          TERMS OF SERVICE
        </h1>
        <div className="space-y-4 text-base leading-relaxed text-neutral-300">
          <p>These terms govern your use of MadMuscles. By signing up, you agree to our recurring subscription payments, billing methods, and general rules of training safety.</p>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <style dangerouslySetInnerHTML={{__html: `
        .rte-content h1 { font-size: 2.25rem; font-weight: bold; margin-bottom: 1rem; color: white; }
        .rte-content h2 { font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem; color: white; }
        .rte-content h3 { font-size: 1.25rem; font-weight: bold; margin-bottom: 0.75rem; color: white; }
        .rte-content h4, .rte-content h5, .rte-content h6 { font-weight: bold; margin-bottom: 0.5rem; color: white; }
        .rte-content p { font-size: 0.875rem; color: #d4d4d4; line-height: 1.625; margin-bottom: 1rem; }
        .rte-content ul, .rte-content ol { padding-left: 1.5rem; font-size: 0.875rem; color: #d4d4d4; margin-bottom: 1rem; }
        .rte-content ul { list-style-type: disc; }
        .rte-content ol { list-style-type: decimal; }
        .rte-content a { color: #FF5A25; text-decoration: underline; }
        .rte-content a:hover { color: #FF703F; }
        .rte-content b, .rte-content strong { color: white; }
        .rte-content img { max-width: 100%; height: auto; border-radius: 0.5rem; margin: 0.25rem; display: inline-block; vertical-align: middle; border: 1px solid #262626; box-sizing: border-box; }
        .rte-content .layout-box { background-color: #111113; border: 1px solid #262626; border-radius: 0.5rem; padding: 1.5rem; min-height: 10px; display: block; }
        .rte-content table { width: 100%; border-collapse: collapse; border: 1px solid #262626; margin: 1.5rem 0; font-size: 0.875rem; color: #d4d4d4; }
        .rte-content th { background-color: #2f3437; color: white; text-align: left; padding: 0.75rem 1rem; border-right: 1px solid #262626; border-bottom: 1px solid #262626; font-weight: 600; }
        .rte-content td { padding: 0.75rem 1rem; border-right: 1px solid #262626; border-bottom: 1px solid #262626; vertical-align: top; }
        .rte-content tr:nth-child(even) td { background-color: #111113; }
        .rte-content tr:nth-child(odd) td { background-color: #0d0d0f; }
      `}} />

      <div className="mx-auto px-6 py-16 md:py-24 rte-content transition-all duration-300" style={{ width: `${pageWidth}%` }}>
        {policyHtml ? (
          <div dangerouslySetInnerHTML={{ __html: policyHtml }} />
        ) : (
          renderDefaultContent()
        )}
      </div>
    </div>
  );
}
