import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Link as LinkIcon, List, ListOrdered, Quote, Undo, Redo, ChevronDown } from 'lucide-react';
import { ChevronRight } from 'lucide-react';

const categories = [
  'Product and pricing questions',
  'Refund requests',
  'Cancel subscription',
  'Account login and profile settings',
  'Payment options or issues with making a payment',
  'Workout plan and training-related questions',
  'Meal plan and nutrition questions',
  'Installation or usage issues',
  'Feedback about the program',
];

export default function Help() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const editorRef = useRef(null);

  const execCmd = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  return (
    <div className="min-h-screen bg-[#111113] text-white flex flex-col pt-16">

      {/* Breadcrumb bar */}
      <div className="bg-[#1c1c1f] border-b border-neutral-800/60 py-3">
        <div className="flex items-center gap-2 text-sm font-medium w-full max-w-5xl mx-auto px-6 md:px-8">
          <Link to="/" className="text-[#FF5A25] hover:underline">MadMuscles</Link>
          <span className="text-neutral-500">/</span>
          <span className="text-[#FF5A25] cursor-pointer" onClick={() => setSelectedCategory(null)}>Submit a request</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-grow px-6 md:px-8 py-12 w-full max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">Submit a request</h1>
        
        {!selectedCategory ? (
          <>
            <p className="text-lg font-bold text-white mb-6">
              Please choose what your request is about:
            </p>

            {/* Category boxes */}
            <div className="flex flex-col w-full">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(cat)}
                  className="flex items-center justify-between px-5 py-4 text-base font-medium text-neutral-200 bg-[#1c1c1f] border border-neutral-700/50 border-b-0 last:border-b transition-colors text-left group"
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,68,0,1)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}
                >
                  <span>{cat}</span>
                  <ChevronRight className="w-5 h-5 text-[#FF5A25] flex-shrink-0 ml-4 group-hover:text-white transition-colors" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="w-full">
            {/* Info Banner */}
            <div className="flex items-start gap-3 bg-[#0f172a] border border-[#1e3a8a] rounded p-4 mb-8">
              <div className="w-5 h-5 rounded-full bg-[#3b82f6] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">i</div>
              <p className="text-sm text-blue-100">To help us assist you more efficiently, please provide as much information as possible in your request</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { 
              e.preventDefault(); 
              const newRequest = {
                id: Date.now(),
                category: selectedCategory,
                email: e.target.email.value,
                subject: e.target.subject.value,
                description: editorRef.current ? editorRef.current.innerHTML : '',
                date: new Date().toISOString()
              };
              const existing = JSON.parse(localStorage.getItem('supportRequests') || '[]');
              localStorage.setItem('supportRequests', JSON.stringify([newRequest, ...existing]));
              alert('Request submitted successfully!'); 
              setSelectedCategory(null); 
            }}>
              {/* Dropdown */}
              <div className="space-y-2">
                <label className="block text-sm text-neutral-300">Please choose what your request is about:</label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-white text-black p-2.5 rounded outline-none border border-transparent focus:border-brand-orange text-sm font-medium"
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm text-neutral-300">Your email address <span className="text-red-500">*</span></label>
                <input type="email" name="email" required className="w-full bg-white text-black p-2.5 rounded outline-none border border-transparent focus:border-brand-orange text-sm" />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="block text-sm text-neutral-300">Subject <span className="text-red-500">*</span></label>
                <input type="text" name="subject" required className="w-full bg-white text-black p-2.5 rounded outline-none border border-transparent focus:border-brand-orange text-sm" />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="block text-sm text-neutral-300">Description <span className="text-red-500">*</span></label>
                <div className="bg-white rounded overflow-hidden flex flex-col border border-gray-300 focus-within:border-brand-orange">
                  {/* Real Toolbar */}
                  <div className="bg-[#f9fafb] border-b border-gray-200 px-3 py-2 flex gap-1 sm:gap-2 text-gray-500 text-sm items-center flex-wrap">
                    <div className="flex items-center gap-0 cursor-pointer hover:text-black relative">
                      <select 
                        onChange={(e) => execCmd('formatBlock', e.target.value)}
                        className="bg-transparent outline-none cursor-pointer text-gray-600 appearance-none pr-5 py-1 z-10"
                      >
                        <option value="P">Paragraph</option>
                        <option value="H1">Heading 1</option>
                        <option value="H2">Heading 2</option>
                        <option value="H3">Heading 3</option>
                        <option value="H4">Heading 4</option>
                        <option value="H5">Heading 5</option>
                        <option value="H6">Heading 6</option>
                      </select>
                      <ChevronDown className="w-3 h-3 absolute right-1 pointer-events-none text-gray-400" />
                    </div>

                    <div className="w-px h-5 bg-gray-300 mx-1"></div>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('bold'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black text-lg font-serif">
                      B
                    </button>
                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('italic'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black text-lg font-serif italic">
                      I
                    </button>
                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('insertHTML', '<code>text</code>'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <Terminal className="w-4 h-4" />
                    </button>

                    <div className="w-px h-5 bg-gray-300 mx-1"></div>

                    <div className="flex items-center">
                      <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('insertHTML', '<pre><code>text</code></pre>'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                        <Terminal className="w-4 h-4" />
                      </button>
                      <ChevronDown className="w-3 h-3 text-gray-400" />
                    </div>

                    <button type="button" onMouseDown={(e) => { 
                      e.preventDefault(); 
                      const url = prompt('Enter the link URL:');
                      if (url) execCmd('createLink', url);
                    }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <LinkIcon className="w-4 h-4" />
                    </button>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('insertUnorderedList'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <List className="w-4 h-4" />
                    </button>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('insertOrderedList'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <ListOrdered className="w-4 h-4" />
                    </button>

                    <div className="w-px h-5 bg-gray-300 mx-1"></div>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('formatBlock', 'BLOCKQUOTE'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black font-serif text-xl leading-none">
                      ❞
                    </button>

                    <div className="flex-grow"></div>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('undo'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <Undo className="w-4 h-4" />
                    </button>

                    <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('redo'); }} className="w-7 h-7 flex items-center justify-center hover:bg-gray-200 rounded text-gray-600 hover:text-black">
                      <Redo className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Editor Area */}
                  <style dangerouslySetInnerHTML={{__html: `
                    .help-rte h1 { font-size: 2em; font-weight: bold; }
                    .help-rte h2 { font-size: 1.5em; font-weight: bold; }
                    .help-rte h3 { font-size: 1.17em; font-weight: bold; }
                    .help-rte a { color: #2563eb; text-decoration: underline; }
                    .help-rte ul { list-style-type: disc; padding-left: 1.5rem; }
                    .help-rte ol { list-style-type: decimal; padding-left: 1.5rem; }
                    .help-rte blockquote { border-left: 4px solid #e5e7eb; padding-left: 1rem; color: #4b5563; font-style: italic; }
                    .help-rte code { background: #f3f4f6; padding: 0.1rem 0.3rem; border-radius: 0.25rem; font-family: monospace; }
                    .help-rte pre { background: #1f2937; color: #fff; padding: 1rem; border-radius: 0.25rem; overflow-x: auto; font-family: monospace; }
                  `}} />
                  <div 
                    ref={editorRef}
                    className="w-full min-h-[160px] p-4 text-black outline-none text-sm help-rte"
                    contentEditable
                  ></div>
                </div>
                <p className="text-xs text-neutral-500 pt-1">Please enter the details of your request. A member of our support staff will respond as soon as possible.</p>
              </div>

              {/* Attachments */}
              <div className="space-y-2 pt-2">
                <label className="block text-sm text-neutral-300">Attachments (optional)</label>
                <div className="border border-dashed border-neutral-400 bg-white rounded p-4 text-center cursor-pointer hover:bg-gray-50 transition-colors">
                  <span className="text-[#FF5A25] text-sm font-medium">Add file</span> <span className="text-gray-400 text-sm">or drop files here</span>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-6">
                <button type="submit" className="bg-[#FF5A25] hover:bg-[#FF703F] text-white font-bold py-2.5 px-6 rounded transition-colors text-sm">
                  Submit
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Bottom back link */}
      <div className="bg-[#1c1c1f] border-t border-neutral-800/60 py-4 text-center">
        <Link to="/" className="text-xs text-neutral-400 hover:text-white transition-colors">
          Back to website
        </Link>
      </div>
    </div>
  );
}
