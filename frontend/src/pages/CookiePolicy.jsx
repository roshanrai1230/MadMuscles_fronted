import React, { useState, useEffect } from 'react';

export default function CookiePolicy() {
  const [policyHtml, setPolicyHtml] = useState(null);
  const [pageWidth, setPageWidth] = useState(80);

  useEffect(() => {
    const savedHtml = localStorage.getItem('cookiePolicyHtml');
    if (savedHtml) {
      setPolicyHtml(savedHtml);
    }
    
    const savedWidth = localStorage.getItem('cookiePolicyWidth');
    if (savedWidth) {
      setPageWidth(Number(savedWidth));
    }
  }, []);

  const renderDefaultContent = () => {
    return (
      <>

        {/* Cookie Emoji Icon */}
        <div className="flex justify-center mb-6">
          <span className="text-8xl">🍪</span>
        </div>

        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-5">Cookie Policy</h1>

        {/* Intro - orange */}
        <p className="text-[#FF5A25] text-sm leading-relaxed mb-3">
          This cookie policy explains how we use cookies and other similar technologies when you use our service,
          what tracking technologies are and why we use them. It also explains how you can control their use.
        </p>
        <p className="text-neutral-300 text-sm leading-relaxed mb-10">
          If you have any questions you can contact us at{' '}
          <a href="mailto:support@madmuscles.com" className="text-[#FF5A25] hover:underline font-semibold">
            support@madmuscles.com
          </a>.
        </p>

        {/* ── Cookies ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="text-base font-bold text-white text-center">Cookies</h2>
          </div>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            A cookie is a small text file which is placed onto your device (eg computer, smartphone or other electronic device)
            when you visit our website to store a range of information, for example, your language preference, or browser and
            device you are using to view the website. Those cookies are set by us and called first-party cookies. We also use
            third party cookies, which are cookies from a domain different that the domain of our website, for our advertising
            and marketing efforts.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            Session cookies expire each time you close your browser and do not remain on your device afterwards. These cookies
            allow our website to link your actions during a particular browser session.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed">
            Persistent cookies will remain on your device for a period of time, and will expire on a set expiration date, or
            when you delete them manually from your cache. These cookies are stored on your device in between browser sessions
            and allow your preferences and actions across our website to be remembered.
          </p>
        </div>

        {/* ── Similar Technologies ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="text-base font-bold text-white text-center">Similar technologies</h2>
          </div>
          <ul className="space-y-5 text-sm text-neutral-300 leading-relaxed">
            {[
              { bold: 'Web beacon', text: ' is a small, transparent image (also known as "pixel tag", "web bug", "GIF") that contains a unique identifier. It is embedded into a website or an email. When your browser reads the code of the website it communicates with our server in order to display the image and, through this process, we are able to acquire information such as technical specifications of your device, operating systems and settings being used. It can also track your activities during a session. Also, it enables us to recognize when each email was opened, from what IP address and from what device. We use this information to improve our email communication.' },
              { bold: 'Software development kits (SDK)', text: ' are third-party software development kits that may be installed in our Service. SDKs help us understand how you interact with our Service and collect certain information about the device and network you use to access the Service.' },
              { bold: 'Local shared objects', text: ', commonly called "Flash cookies", are pieces of data that websites which use Adobe Flash may store on a user\'s computer to facilitate the Flash functionality. We may use Adobe Flash to display graphics, interactive animations and other enhanced functionality. Local shared objects can track similar parameters to cookies but they can also provide information on your use of the specific feature that the cookie is enabling. For example, if it facilitates the display of a video then we can receive details of how much of the video was watched and when viewing stopped. Flash cookie management tools can be accessed directly via ', link: { text: 'www.adobe.com', href: 'https://www.adobe.com' }, end: '.' },
              { bold: 'HTML5 local storage.', text: ' HTML 5 is the fifth version of the HTML language and contains functionality that allows information to be stored locally within the browser\'s data files. HTML5 local storage operates in a similar way to cookies but differs in that it can hold greater amounts of information and does not rely on an exchange of data with the website\'s server.' },
              { bold: 'Fingerprinting', text: ' is a technique that involves combining a set of information elements in order to uniquely identify a particular device. These information elements include, for example: data from configuration of the device, CSS information, JavaScript objects, installed fonts, installed plugins with the browser, use of any APIs, HTTP header information, clock information.' },
              { bold: 'Device Identifiers', text: ' are identifiers comprised of numbers and letters, which are unique to each specific device. These include Apple\'s ID for Advertisers (IDFA) and Google\'s Android Advertising ID (AAID). They are stored on the device and are used to recognize you and your devices across different apps and devices for marketing and advertising purposes. You can reset your device identifier or opt out of personalized advertising in the settings of your device.' },
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-neutral-500 mt-0.5 shrink-0">•</span>
                <span>
                  <span className="font-bold text-white">{item.bold}</span>
                  {item.text}
                  {item.link && <a href={item.link.href} className="text-[#FF5A25] hover:underline">{item.link.text}</a>}
                  {item.end}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── How can you manage ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="text-base font-bold text-white text-center">How can you manage your cookies and similar technologies?</h2>
          </div>

          {/* Disabling Cookies */}
          <div className="mb-6">
            <h3 className="flex items-center gap-2 font-bold text-white text-sm mb-3">
              <span className="text-neutral-500">🔗</span> Disabling Cookies
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed mb-4">
              Most browsers allow you to refuse to accept cookies and to delete cookies. Typically, such information can be
              found under the browser's 'Help', 'Preferences', or 'Options' menus. Also, your browser may have settings
              allowing you to manage Cookies on a site-by-site basis as well as provide for incognito mode.
            </p>
            <ul className="space-y-3 mb-4">
              {['Chrome', 'Firefox', 'Opera', 'Internet Explorer', 'Safari', 'Edge'].map(b => (
                <li key={b} className="flex gap-3">
                  <span className="text-neutral-500 mt-0.5">•</span>
                  <span className="text-[#FF5A25] font-semibold">{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-300 text-sm leading-relaxed mb-2">
              The detailed instructions on how to control your cookies through browser setting can also be found here:{' '}
              <a href="https://www.aboutcookies.org/how-to-control-cookies/" className="text-[#FF5A25] hover:underline">
                https://www.aboutcookies.org/how-to-control-cookies/
              </a>.
            </p>
            <p className="text-neutral-300 text-sm leading-relaxed mb-2">
              Should you wish to change your previously provided to us Cookie-related choices, please click the link below:
            </p>
            <p className="text-sm mb-4">
              <span className="text-[#FF5A25] italic underline cursor-pointer">E-privacy Settings</span>
            </p>
            <p className="text-neutral-300 text-sm leading-relaxed mb-4">
              You can exercise your preferences and opt out of personalized advertisements with regard to your mobile devices
              (smartphones, tablets) by updating your mobile device settings:
            </p>
            <ul className="space-y-3 text-sm text-neutral-300 leading-relaxed">
              <li className="flex gap-3"><span className="text-neutral-500 mt-0.5">•</span><span>IOS devices: Settings -{'>'} Privacy -{'>'} Tracking -{'>'} Allow Apps to Request to Track (uncheck);</span></li>
              <li className="flex gap-3"><span className="text-neutral-500 mt-0.5">•</span><span>Android Devices -{'>'} Settings -{'>'} Google -{'>'} Ads -{'>'} Opt Out of Ads Personalization;</span></li>
              <li className="flex gap-3"><span className="text-neutral-500 mt-0.5">•</span><span>downloading the Digital Advertising Alliance's <span className="text-[#FF5A25]">AppChoices app</span> and configuring it to opt out of particular advertising solutions.</span></li>
            </ul>
          </div>
        </div>

        {/* ── Opt-out ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="text-base font-bold text-white text-center">Opt-out of internet-based advertising</h2>
          </div>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            The third-party advertisers, ad agencies and vendors with which we work may be members of the Network Advertising
            Initiative, the Digital Advertising Alliance Self-Regulatory Program for Online Behavioral Advertising, the European
            Digital Advertising Alliance. To opt-out of interest-based advertising from the participating companies, visit the
            following links:
          </p>
          <ul className="space-y-3 text-sm text-neutral-300 leading-relaxed">
            {[
              { label: 'Network Advertising Initiative', href: 'https://optout.networkadvertising.org/' },
              { label: 'Digital Advertising Alliance', href: 'https://optout.aboutads.info/' },
              { label: 'Digital Advertising Alliance (Canada)', href: 'https://youradchoices.ca/' },
              { label: 'Digital Advertising Alliance (EU)', href: 'https://www.youronlinechoices.com/' },
              { label: 'DAA AppChoices page', href: 'https://www.aboutads.info/appchoices/' },
            ].map(l => (
              <li key={l.label} className="flex gap-3">
                <span className="text-neutral-500 mt-0.5">•</span>
                <span>{l.label} – <a href={l.href} className="text-[#FF5A25] hover:underline">{l.href}</a></span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── What cookies do we use ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-neutral-500 text-base">🔗</span>
            <h2 className="text-base font-bold text-white text-center">What cookies do we use?</h2>
          </div>
          <ul className="space-y-4 text-sm text-neutral-300 leading-relaxed mb-8">
            {[
              { bold: 'Strictly Necessary', text: ' – Required for core features like loading workouts, syncing progress, and enabling secure login. By utilizing them, we can (i) remember your preferences as you navigate our products, (ii) ensure swift loading of the content you request, (iii) enhance the security of our products, and (iv) enable other functionalities of our products.' },
              { bold: 'Functional', text: ' – Help remember your preferences, language, or active goals. Additionally, they provide you with a more consistent user experience by remembering your settings, keeping you logged in for extended periods, or saving your shopping cart selections.' },
              { bold: 'Performance', text: ' – Count visits and identify traffic sources, analyze how users interact with the app, e.g., which workout formats are most popular or where users tend to drop off.' },
              { bold: 'Targeting', text: ' – Allow us and our partners to show you fitness-related ads that may interest you, such as new training programs. If these technologies are enabled and you interact with our website or app, you might see ads for our products in your social media feeds.' },
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-neutral-500 mt-0.5">•</span>
                <span><span className="font-bold text-white">{item.bold}</span>{item.text}</span>
              </li>
            ))}
          </ul>

          {/* Cookies Table */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-neutral-500 text-sm">🔗</span>
            <h3 className="font-bold text-[#FF5A25] text-sm">The list of cookies we use</h3>
          </div>
          <div className="overflow-x-auto border border-neutral-800">
            <table className="w-full text-sm text-neutral-300 border-collapse">
              <thead>
                <tr className="bg-[#2f3437] text-white text-left border-b border-neutral-700">
                  <th className="px-4 py-3 font-semibold border-r border-neutral-800 whitespace-nowrap">Cookie name</th>
                  <th className="px-4 py-3 font-semibold border-r border-neutral-800 whitespace-nowrap">Provider</th>
                  <th className="px-4 py-3 font-semibold border-r border-neutral-800">Description</th>
                  <th className="px-4 py-3 font-semibold border-r border-neutral-800 whitespace-nowrap">Type</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Expiration</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'OptanonConsent', provider: 'OneTrust', desc: 'This cookie is set by the cookie compliance solution from OneTrust. It stores information about the categories of cookies the site uses and whether visitors have given or withdrawn consent for the use of each category. This enables site owners to prevent cookies in each category from being set in the users browser, when consent is not given. The cookie has a normal lifespan of one year, so that returning visitors to the site will have their preferences remembered. It contains no information that can identify the site visitor.', type: 'Strictly Necessary' },
                  { name: 'countryCode', provider: 'Harna', desc: 'This cookie is used to store the country code of the visitor\'s location to provide region-specific content and improve the user experience.', type: 'Strictly Necessary' },
                  { name: 'OptanonAlertBoxClosed', provider: 'OneTrust', desc: 'This cookie is set by websites using certain versions of the cookie law compliance solution from OneTrust. It is set after visitors have seen a cookie information notice and in some cases only when they actively close the notice down. It enables the website not to show the message more than once to a user. The cookie has a one year lifespan and contains no personal information.', type: 'Strictly Necessary' },
                  { name: '_tt_enable_cookie', provider: 'TikTok', desc: 'This cookie is used to remember the user\'s preferences regarding the use of cookies on the website.', type: 'Targeting' },
                  { name: 'X-AB', provider: 'SnapChat', desc: 'Used by Snapchat to implement advertisement content on the website.', type: 'Targeting' },
                  { name: '_scid', provider: 'SnapChat', desc: 'This cookie is set by Snapchat to store Snapchat Pixel unique ID of the User.', type: 'Targeting' },
                  { name: '_scid_r', provider: 'SnapChat', desc: 'This cookie name is associated with Snapchat and sets a unique ID, enabling advertisements based on your interests.', type: 'Targeting' },
                  { name: 'sc_at', provider: 'SnapChat', desc: 'Snapchat sets this cookie for showing relevant advertising based on the user\'s movement.', type: 'Targeting' },
                  { name: '_uetsid', provider: 'Microsoft', desc: 'Bing Ads sets this cookie to engage with a user that has previously visited the website.', type: 'Targeting' },
                  { name: '_uetvid', provider: 'Microsoft', desc: 'Bing Ads sets this cookie to engage with a user that has previously visited the website.', type: 'Targeting' },
                  { name: 'CLID', provider: 'Microsoft', desc: 'Microsoft Clarity set this cookie to store information about how visitors interact with the website.', type: 'Performance' },
                  { name: 'SM', provider: 'Microsoft', desc: 'Microsoft Clarity cookie set for synchronizing the MUID across Microsoft domains.', type: 'Performance' },
                  { name: 'MUID', provider: 'Microsoft', desc: 'Microsoft Bing sets this cookie to identify unique web browsers visiting Microsoft sites.', type: 'Targeting' },
                  { name: '_clck', provider: 'Microsoft', desc: 'Microsoft Clarity sets this cookie to retain the browser\'s Clarity User ID and settings.', type: 'Performance' },
                  { name: 'MR', provider: 'Microsoft', desc: 'This cookie, set by Bing, is used to collect user information for analytics purposes.', type: 'Performance' },
                  { name: 'SRM_B', provider: 'Microsoft', desc: 'Used by Microsoft Advertising as a unique ID for visitors.', type: 'Targeting' },
                  { name: 'ANONCHK', provider: 'Microsoft', desc: 'Set by Bing, used to store a user\'s session ID and verify the clicks from ads on the Bing search engine.', type: 'Targeting' },
                  { name: '_clsk', provider: 'Microsoft', desc: 'Microsoft Clarity sets this cookie to store and consolidate a user\'s pageviews into a single session recording.', type: 'Performance' },
                  { name: 'u_sclid', provider: 'Google', desc: 'Sets a unique ID for the visitor for third party advertisers to target with relevant advertisement.', type: 'Targeting' },
                  { name: 'u_sclid_r', provider: 'Google', desc: 'Sets a unique ID for the visitor for third party advertisers to target with relevant advertisement.', type: 'Targeting' },
                  { name: 'u_scsid', provider: 'Google', desc: 'Registers data on visitors\' website-behaviour for internal analysis and website optimization.', type: 'Targeting' },
                  { name: '_cltk', provider: 'Microsoft', desc: 'Stores user IDs, preferences, and interactions to give businesses a better idea of how consumers are behaving.', type: 'Performance' },
                  { name: '_fbp', provider: 'Meta', desc: 'Associated with Meta (Facebook), helps track visits across different websites for marketing purposes.', type: 'Targeting' },
                  { name: '_fbc', provider: 'Meta', desc: 'Associated with Meta (Facebook), helps track visits across different websites for marketing purposes.', type: 'Targeting' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-[#111113]' : 'bg-[#0d0d0f]'}>
                    <td className="px-4 py-3 border-b border-r border-neutral-800/50 font-mono text-sm text-white whitespace-nowrap align-top">{row.name}</td>
                    <td className="px-4 py-3 border-b border-r border-neutral-800/50 whitespace-nowrap align-top">{row.provider}</td>
                    <td className="px-4 py-3 border-b border-r border-neutral-800/50 text-neutral-300 leading-relaxed align-top">{row.desc}</td>
                    <td className="px-4 py-3 border-b border-r border-neutral-800/50 whitespace-nowrap align-top text-sm">{row.type}</td>
                    <td className="px-4 py-3 border-b border-neutral-800/50 align-top text-neutral-500"> </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Pixels ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <h3 className="font-bold text-white text-sm mb-4">The list of pixels we use</h3>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            We use pixels mostly for the purpose of behavioral advertising. Under the laws of certain jurisdictions,
            we will ask for your explicit consent through the cookie banner to turn on the pixels.
          </p>
          <p className="text-neutral-300 text-sm mb-3">Below, you can see the list of pixels currently in use:</p>
          <ul className="space-y-2 text-sm text-neutral-300">
            {['Bing', 'Twitter', 'Snapchat', 'Pinterest', 'Meta', 'Google Ads'].map(p => (
              <li key={p} className="flex gap-3">
                <span className="text-neutral-500">•</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── SDKs ── */}
        <div className="border-t border-neutral-800 pt-8 mb-6">
          <h3 className="font-bold text-white text-sm mb-4">Software Development Kits (SDKs) Mobile</h3>
          <p className="text-neutral-300 text-sm leading-relaxed mb-3">
            SDKs are third-party software development kits that may be installed in our mobile application. SDKs help us
            understand how you interact with our App and collect certain information about the device and network you use
            to access the application.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-3">
            Our mobile application is not used to present you with third-party advertising. You can browse with full
            confidence in the protection of your privacy.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-3">
            <span className="font-bold text-white">AppsFlyer SDK:</span> Facilitates measurement of performance and
            analysis of customer acquisition campaigns. Further information about AppsFlyer SDK is available at{' '}
            <a href="https://www.appsflyer.com/product/security-and-privacy/" className="text-[#FF5A25] hover:underline">
              https://www.appsflyer.com/product/security-and-privacy/
            </a>.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            You can deactivate this data processing at any time via{' '}
            <a href="https://www.appsflyer.com/optout" className="text-[#FF5A25] hover:underline">
              https://www.appsflyer.com/optout
            </a>.
          </p>
          <p className="text-neutral-300 text-sm font-semibold mb-2">Advertising ID. You can tailor your device settings to control your advertising ID:</p>
          <ul className="space-y-2 text-sm text-neutral-300">
            <li className="flex gap-3"><span className="text-neutral-500">•</span><span>On Apple devices, you can enable the "Limit Ad Tracking" setting in your device settings.</span></li>
            <li className="flex gap-3"><span className="text-neutral-500">•</span><span>On Android devices, you can enable the "Opt out of Ads Personalization" in your device settings.</span></li>
          </ul>
        </div>

        {/* ── Evolves ── */}
        <div className="border-t border-neutral-800 pt-8">
          <h3 className="font-bold text-white text-sm mb-3">Our Cookie Policy evolves…</h3>
          <p className="text-neutral-300 text-sm leading-relaxed">
            Like the digital landscape itself, this cookie policy may be updated periodically. We encourage you to stay
            informed! Any modifications to our cookie policy will be published on our website, ensuring you always have
            access to the current version. We suggest reviewing this page occasionally to stay current with any policy updates.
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
