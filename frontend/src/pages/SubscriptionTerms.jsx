import React, { useState, useEffect } from 'react';

export default function SubscriptionTerms() {
  const [policyHtml, setPolicyHtml] = useState(null);
  const [pageWidth, setPageWidth] = useState(50); // Default to 50% for this page

  useEffect(() => {
    const savedHtml = localStorage.getItem('subscriptionTermsHtml');
    if (savedHtml) {
      setPolicyHtml(savedHtml);
    }
    
    const savedWidth = localStorage.getItem('subscriptionTermsWidth');
    if (savedWidth) {
      setPageWidth(Number(savedWidth));
    }
  }, []);

  const renderDefaultContent = () => {
    return (
      <>
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-10">
          Subscription Terms
        </h1>

        <div className="space-y-8 text-base leading-relaxed">

          {/* 1. Free trial */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">1. Free trial</h2>
            <p className="text-neutral-300">
              We may offer a free trial subscription for service. Unless you cancel before the end of the
              free trial, you will be automatically charged a price indicated on the payment screen for a
              chosen subscription period.
            </p>
          </section>

          {/* 2. Subscription */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">2. Subscription</h2>
            <p className="text-neutral-300">
              The subscription begins from the first payment and renews automatically at the end of each
              period (each week, month, 6 months, year, or otherwise, depending on the option selected by
              you at the time of purchase) until you cancel.
            </p>
          </section>

          {/* 3. Payment method */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">3. Payment method</h2>
            <p className="text-neutral-300">
              Payment will be charged to the payment method you submitted at the time of purchase at
              confirmation of purchase. You authorize us to charge the applicable subscription fees to the
              payment method that you submit.
            </p>
          </section>

          {/* 4. Cancellation */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">4. Cancellation</h2>
            <p className="text-neutral-300 mb-4">
              Canceling your subscription means that the automatic renewal will be disabled, but you will
              still have access to all your subscription features for the remaining time of your
              then-current period. Note that deleting the app does not cancel your subscriptions.
            </p>

            <p className="text-neutral-300 mb-3">
              <span className="font-semibold text-white">If you purchased a subscription or enabled trial on App Store:</span>{' '}
              You can cancel a trial or a subscription anytime by turning-off autorenewal through your Apple ID account settings. To avoid
              being charged, cancel the subscription in your Apple ID account settings before the end of the trial or
              then-current subscription period. You alone can manage your subscriptions. Learn more about
              managing subscriptions (and how to cancel them) on{' '}
              <a href="https://support.apple.com" className="text-[#FF5A25] hover:underline">Apple support page</a>.
            </p>

            <p className="text-neutral-300 mb-3">
              <span className="font-semibold text-white">If you purchased a subscription or enabled trial on Google Play:</span>{' '}
              You can cancel a trial or a subscription anytime by turning off auto-renewal through your
              Google Play account settings. To avoid being charged, cancel the subscription in your
              account settings before the end of the trial or then-current subscription period. You alone
              can manage your subscriptions. Learn more about managing subscriptions (and how to cancel them) on{' '}
              <a href="https://support.google.com/googleplay" className="text-[#FF5A25] hover:underline">Google's support page</a>.
            </p>

            <p className="text-neutral-300 mb-6">
              <span className="font-semibold text-white">If you purchased a subscription or enabled trial on our website:</span>{' '}
              You can cancel a trial or a subscription in the settings.
              Follow this path: Settings {'>'} My account {'>'} My Subscription {'>'} Cancel Renewal.
            </p>

            {/* App Screenshots */}
            <div className="grid grid-cols-3 gap-3 mb-2">
              <img src="/src/main-img/1.1.webp" alt="Settings Menu" className="w-full h-auto object-contain" />
              <img src="/src/main-img/2.webp" alt="My Account" className="w-full h-auto object-contain" />
              <img src="/src/main-img/6_(5).webp" alt="My Subscription" className="w-full h-auto object-contain" />
            </div>
          </section>

          {/* 5. Changes */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">5. Changes</h2>
            <p className="text-neutral-300">
              To the maximum extent permitted by applicable laws, we may change subscription fees at any
              time. We will give you reasonable notice of any such pricing changes by posting the new prices
              on the app and/or by sending you an email notification, or in other prominent way. If you do
              not wish to pay the new fees, you can cancel the applicable subscription prior to the change
              going into effect.
            </p>
          </section>

          {/* 6. Refunds */}
          <section>
            <h2 className="text-white font-bold text-base mb-2">6. Refunds</h2>
            <p className="text-neutral-300">
              Please be aware that, to the extent permitted by applicable law, all purchases are generally
              non-refundable and non-exchangeable unless otherwise specified in our{' '}
              <span className="text-[#FF5A25] cursor-pointer hover:underline">Refund Policy</span> or required by applicable law.
              To determine your eligibility for a refund and obtain relevant instructions, please refer to
              our <span className="text-[#FF5A25] cursor-pointer hover:underline">Refund Policy</span>.
            </p>
          </section>

          {/* Contact & Note */}
          <section className="space-y-3 pt-2">
            <p className="text-neutral-300">
              If you have any questions in relation to the subscription terms, please contact us at{' '}
              <a href="mailto:support@madmuscles.com" className="text-[#FF5A25] hover:underline">
                support@madmuscles.com
              </a>.
            </p>
            <p className="text-neutral-300">
              Please take a screenshot of this information for your reference. This may help you to control your subscriptions.
            </p>
            <p className="text-neutral-500 text-sm">Last updated: 15.06.2026</p>
          </section>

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
