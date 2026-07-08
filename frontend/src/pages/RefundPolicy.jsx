import React, { useState, useEffect } from 'react';

export default function RefundPolicy() {
  const [policyHtml, setPolicyHtml] = useState(null);
  const [pageWidth, setPageWidth] = useState(50); // Default to 50% for this page

  useEffect(() => {
    const savedHtml = localStorage.getItem('refundPolicyHtml');
    if (savedHtml) {
      setPolicyHtml(savedHtml);
    }
    
    const savedWidth = localStorage.getItem('refundPolicyWidth');
    if (savedWidth) {
      setPageWidth(Number(savedWidth));
    }
  }, []);

  const renderDefaultContent = () => {
    return (
      <>
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase tracking-wide">
          REFUND POLICY
        </h1>

        {/* Table of Contents Link */}
        <div className="mb-12">
          <a href="#general" className="text-[#FF5A25] uppercase text-sm font-semibold hover:underline">
            1. GENERAL REFUND RULES
          </a>
        </div>

        {/* Content Section */}
        <div className="space-y-4 text-base leading-relaxed text-neutral-300" id="general">
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="font-bold text-white text-lg uppercase">1. GENERAL REFUND RULES</h2>
          </div>

          <p>
            We value any feedback and do everything to make our customers happy with our products and
            services. However, if you are not completely satisfied with our services, you can get a refund
            according to the terms provided herein.
          </p>

          <p>
            As a general rule, payments are non-refundable and non-exchangeable where a refund is required
            under applicable law. However, in certain circumstances we may review and approve refund
            requests on a case-by-case basis at our sole discretion.
          </p>

          <p>
            A refund can usually be claimed only during the subscription period. If the subscription period has
            expired before you made a request for a refund, we will not be able to provide you with a refund.
          </p>

          <p>
            If technical problems prevent or unreasonably delay the delivery of our service, your exclusive and
            sole remedy will be a refund of the price paid for the affected service.
          </p>

          <p>
            <span className="font-bold text-white">Note for residents of US states.</span> If you reside in California and cancel the purchase at any time
            prior to midnight of the third business day after the date of such purchase, we will return the
            payment you have made.
          </p>

          <p>
            <span className="font-bold text-white">Note for the EU residents:</span> If you are an EU user, you have a period of 14 days to withdraw from a
            contract, without giving any reason, and without incurring any costs.
          </p>

          <p>
            The cancellation period will expire after 14 days from your purchase of the Service. If you have
            benefitted from a free trial, the cancellation period will expire 14 days from the beginning of your
            free trial.
          </p>

          <p>
            Subject to the above clause, to exercise the right of withdrawal, you must inform us of your
            decision to withdraw from this contract by e-mail at{' '}
            <a href="mailto:support@madmuscles.com" className="text-[#FF5A25] hover:underline">
              support@madmuscles.com
            </a>. You may use
            the <span className="text-[#FF5A25] cursor-pointer hover:underline">model withdrawal form</span>, but it is not obligatory.
          </p>

          <p>
            To meet the withdrawal deadline, it is sufficient for you to send your communication concerning
            your exercise of the right of withdrawal before the withdrawal period has expired.
          </p>

          <p>
            If you withdraw from this contract, we shall reimburse you for all payments received from you. We
            will make the reimbursement without undue delay, and in any event not later than 14 days from
            the day on which we are informed about your decision to withdraw from this contract. We will
            carry out such reimbursement using the same means of payment as you used for the initial
            transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as
            a result of such reimbursement.
          </p>

          <p>
            If you have been presented with, and you have provided your prior express consent to begin the
            performance during the right of withdrawal period and acknowledgment that you will lose your
            right of withdrawal, then, unless the Service is defective, you will not be eligible for a refund in
            relation to digital content and will only be eligible to a proportional refund in relation to digital
            service. If this provision applies, we will provide you with a copy of the confirmation of your prior
            express consent and acknowledgment on a durable medium.
          </p>

          <p>
            <span className="font-bold text-white">Note for Brazil residents.</span> In accordance with Brazilian Consumer Protection Law , you have the
            right to cancel your purchase of the Service within seven (7) calendar days from the date of
            purchase, without providing any reason. If you exercise this right, we will refund the full amount
            paid without undue delay. The refund will be processed using the same payment method used for
            the original transaction, unless expressly agreed otherwise.
          </p>

          <p className="pt-2">
            <span className="font-bold text-white">How to request a refund.</span> If you are eligible for a refund, as outlined herein or required by
            applicable law, and would like to request one, please follow the instructions below:
          </p>

          <p className="font-bold text-white pt-2">
            App Store Purchases:
          </p>

          <p>
            If you purchased a subscription or enabled a free trial through the App Store, please note that
            refunds are handled by Apple. To request a refund, follow the instructions provided on the{' '}
            <a href="https://support.apple.com" className="text-[#FF5A25] hover:underline">
              Apple support page
            </a>.
          </p>

          <p className="font-bold text-white pt-2">
            Google Play Store or Website Purchases:
          </p>

          <p>
            If you purchased a subscription or enabled a free trial using your Google Play Store account or
            directly through our website, please contact our support team at{' '}
            <a href="mailto:support@madmuscles.com" className="text-[#FF5A25] hover:underline">
              support@madmuscles.com
            </a>.
          </p>

          <p className="pt-4 font-bold text-white">
            Last updated: 23 June 2026
          </p>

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
