import React, { useState, useEffect } from 'react';

export default function ReviewPolicy() {
  const [policyHtml, setPolicyHtml] = useState(null);
  const [pageWidth, setPageWidth] = useState(80);

  useEffect(() => {
    const savedHtml = localStorage.getItem('reviewPolicyHtml');
    if (savedHtml) {
      setPolicyHtml(savedHtml);
    }
    
    const savedWidth = localStorage.getItem('reviewPolicyWidth');
    if (savedWidth) {
      setPageWidth(Number(savedWidth));
    }
  }, []);

  const renderDefaultContent = () => {
    return (
      <>
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
          MadMuscles Review Policy
        </h1>

        {/* Intro paragraph */}
        <p className="text-neutral-300 text-sm leading-relaxed mb-8">
          On this page you can find information about how we obtain, verify and publish consumer reviews
          on the MadMuscles website (the "<span className="font-bold text-white">Website</span>").
        </p>

        {/* Section 1 */}
        <section className="mb-8">
          <h2 className="text-base font-bold text-white mb-3">Where do we get reviews?</h2>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            In order to get reviews and feedback from our users on their experience using the Website and
            mobile application MadMuscles (the "<span className="font-bold text-white">App</span>"), we use different means, for example:
          </p>

          <ul className="space-y-4 text-sm text-neutral-300 leading-relaxed">
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>
                We may take reviews that users left about the App in Apple AppStore and/or Google Play
                Market (the "<span className="font-bold text-white">Stores</span>");
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>We may check the specialized online review sites, for example, Trustpilot;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>We may ask our users about their experience in a communication with our support team;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>We may take reviews from posts and comments on our social media channels.</span>
            </li>
          </ul>

          <p className="text-neutral-300 text-sm leading-relaxed mt-5">
            Sometimes we may invite our users to submit reviews and offer a reward to those who made it.
            The reward does not depend on the content of the review submitted (e.g. the reward is given
            whether the review was positive or negative).
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mt-3">
            We add a mark alongside a review disclosing that it was obtained in exchange of a reward,
            otherwise sponsored or influenced by a contractual relationship between us and the author of the review.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t border-neutral-800 mb-8" />

        {/* Section 2 */}
        <section className="mb-8">
          <h2 className="text-base font-bold text-white mb-3">How we check the identity of reviews' authors?</h2>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            Depending on the review source, we may use different methods to verify that the review author
            is a real person who actually used our Website or App.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            When we use on the Website reviews taken from the Stores, we do not undertake any additional
            checks of the reviewer's identity. This is because the Stores allow publishing reviews only
            to people who actually downloaded and used the App, and have implemented internal user
            verification procedures on which we can rely.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            In the other cases, i.e., when we consult specialized online review sites, our social media
            channels or communicate with users via support, the following procedures to confirm the
            identity of the review's author are in place:
          </p>
          <ul className="space-y-3 text-sm text-neutral-300 leading-relaxed">
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>Verifying the email address by sending one or more emails and awaiting response;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>
                Verifying the review author's email address in comparison with the email used during
                registration or making a purchase on the Website or in the App;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>Verifying identification by geolocation or IP address; and</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>Verification by using a single user per email address.</span>
            </li>
          </ul>
        </section>

        {/* Divider */}
        <div className="border-t border-neutral-800 mb-8" />

        {/* Section 3 */}
        <section className="mb-8">
          <h2 className="text-base font-bold text-white mb-3">How are the reviews placed?</h2>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            On our Website, you may find reviews selected by us from the Stores, as well as those obtained
            via other methods. When we use reviews on the Website, we either publish them as they were
            written by the reviewer, or correct grammatical and typing errors, and/or shorten them. We do
            not change the meaning of the review and its tone.
          </p>
        </section>

        {/* Divider */}
        <div className="border-t border-neutral-800 mb-8" />

        {/* Section 4 */}
        <section>
          <h2 className="text-base font-bold text-white mb-3">Does we publish all reviews we receive?</h2>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            We review and publish all reviews that we receive from our users, except that we may decide
            not to publish a review when:
          </p>
          <ul className="space-y-3 text-sm text-neutral-300 leading-relaxed">
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>We cannot confirm that the review's author is our user;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It contains obscene, discriminatory or otherwise inappropriate language;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It contains advertising or promotions of other products or services;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It contains personal data of third parties or otherwise violates privacy rights;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It is a fake or spam review;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It is incomprehensible or irrelevant to our products or services;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>We have reason to believe that the review was written under duress or in exchange for a reward from a third party;</span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-500 mt-0.5">•</span>
              <span>It contains defamatory, libelous, or otherwise unlawful statements.</span>
            </li>
          </ul>
        </section>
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
