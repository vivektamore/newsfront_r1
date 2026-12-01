'use client';

import React, { useState, useRef, useEffect } from 'react';

interface WysiwygEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
}

export function WysiwygEditor({
  value,
  onChange,
  placeholder = 'Compose investigative journalism and intelligence content...',
  minHeight = '380px',
}: WysiwygEditorProps) {
  const [mode, setMode] = useState<'visual' | 'html' | 'preview'>('visual');
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const [showCustomTagModal, setShowCustomTagModal] = useState(false);

  // Link state
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [linkNewTab, setLinkNewTab] = useState(true);

  // Image state
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [imageCaption, setImageCaption] = useState('');

  // Table state
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  // Custom Tag state
  const [customTag, setCustomTag] = useState('div');
  const [customClass, setCustomClass] = useState('p-4 bg-slate-50 rounded-xl border border-slate-200');
  const [customAttrs, setCustomAttrs] = useState('');
  const [customContent, setCustomContent] = useState('');

  const visualEditorRef = useRef<HTMLDivElement>(null);
  const isUpdatingFromProp = useRef(false);

  // Sync value from prop to visual editor innerHTML
  useEffect(() => {
    if (visualEditorRef.current && mode === 'visual') {
      if (visualEditorRef.current.innerHTML !== value) {
        isUpdatingFromProp.current = true;
        visualEditorRef.current.innerHTML = value || '';
        isUpdatingFromProp.current = false;
      }
    }
  }, [value, mode]);

  // Handle content change in visual editor
  const handleVisualInput = () => {
    if (isUpdatingFromProp.current || !visualEditorRef.current) return;
    const html = visualEditorRef.current.innerHTML;
    onChange(html);
  };

  // Execute standard formatting commands
  const execCmd = (command: string, arg: string | undefined = undefined) => {
    if (mode !== 'visual') {
      setMode('visual');
      setTimeout(() => {
        document.execCommand(command, false, arg);
        handleVisualInput();
      }, 50);
      return;
    }
    visualEditorRef.current?.focus();
    document.execCommand(command, false, arg);
    handleVisualInput();
  };

  // Insert arbitrary HTML fragment at current selection
  const insertHtml = (htmlSnippet: string) => {
    if (mode === 'html') {
      onChange(value + '\n' + htmlSnippet);
      return;
    }

    visualEditorRef.current?.focus();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const el = document.createElement('div');
      el.innerHTML = htmlSnippet;
      const frag = document.createDocumentFragment();
      let node;
      let lastNode;
      while ((node = el.firstChild)) {
        lastNode = frag.appendChild(node);
      }
      range.insertNode(frag);
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } else if (visualEditorRef.current) {
      visualEditorRef.current.innerHTML += htmlSnippet;
    }
    handleVisualInput();
  };

  // Insert Link
  const handleInsertLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkUrl) return;
    const target = linkNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
    const text = linkText || linkUrl;
    insertHtml(`<a href="${linkUrl}"${target} class="text-[#2563eb] underline hover:text-[#1d4ed8]">${text}</a>`);
    setShowLinkModal(false);
    setLinkUrl('');
    setLinkText('');
  };

  // Insert Image
  const handleInsertImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) return;
    const captionHtml = imageCaption
      ? `<figcaption class="text-xs text-slate-500 italic mt-1.5 text-center">${imageCaption}</figcaption>`
      : '';
    const imgHtml = `
<figure class="my-6">
  <img src="${imageUrl}" alt="${imageAlt || 'Editorial visual'}" class="w-full rounded-xl object-cover shadow-sm border border-slate-200" />
  ${captionHtml}
</figure>
`;
    insertHtml(imgHtml);
    setShowImageModal(false);
    setImageUrl('');
    setImageAlt('');
    setImageCaption('');
  };

  // Insert Table
  const handleInsertTable = (e: React.FormEvent) => {
    e.preventDefault();
    let tableHtml = '<div class="overflow-x-auto my-6"><table class="w-full border-collapse border border-slate-200 text-xs text-left">\n  <thead>\n    <tr class="bg-slate-100">\n';
    for (let c = 1; c <= tableCols; c++) {
      tableHtml += `      <th class="border border-slate-200 p-2.5 font-bold text-slate-800">Header ${c}</th>\n`;
    }
    tableHtml += '    </tr>\n  </thead>\n  <tbody>\n';
    for (let r = 1; r <= tableRows; r++) {
      tableHtml += '    <tr>\n';
      for (let c = 1; c <= tableCols; c++) {
        tableHtml += `      <td class="border border-slate-200 p-2.5 text-slate-700">Data ${r}-${c}</td>\n`;
      }
      tableHtml += '    </tr>\n';
    }
    tableHtml += '  </tbody>\n</table></div>\n';
    insertHtml(tableHtml);
    setShowTableModal(false);
  };

  // Insert Custom Tag
  const handleInsertCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    const tag = customTag.trim().toLowerCase() || 'div';
    const classAttr = customClass.trim() ? ` class="${customClass.trim()}"` : '';
    const extraAttr = customAttrs.trim() ? ` ${customAttrs.trim()}` : '';
    const inner = customContent || 'Custom block content here';
    const fullTag = `<${tag}${classAttr}${extraAttr}>${inner}</${tag}>`;
    insertHtml(fullTag);
    setShowCustomTagModal(false);
    setCustomContent('');
  };

  // Word count & Reading time
  const plainText = value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="border border-slate-200 rounded-xl bg-white shadow-xs overflow-hidden flex flex-col">
      {/* Top Toolbar */}
      <div className="p-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        {/* Formatting Actions */}
        <div className="flex flex-wrap items-center gap-1">
          {/* View Mode Toggle */}
          <div className="bg-slate-200 p-0.5 rounded-lg flex items-center mr-2">
            <button
              type="button"
              onClick={() => setMode('visual')}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                mode === 'visual' ? 'bg-white text-[#2563eb] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="WYSIWYG Visual Editor"
            >
              Visual
            </button>
            <button
              type="button"
              onClick={() => setMode('html')}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                mode === 'html' ? 'bg-white text-[#2563eb] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="HTML Source Code Mode"
            >
              &lt;HTML&gt;
            </button>
            <button
              type="button"
              onClick={() => setMode('preview')}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                mode === 'preview' ? 'bg-white text-[#2563eb] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Live Rendered Article Preview"
            >
              Preview
            </button>
          </div>

          <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

          {/* Heading Dropdown */}
          <select
            onChange={(e) => {
              if (!e.target.value) return;
              if (e.target.value === 'dropcap') {
                insertHtml('<p class="dropcap">Opening investigative paragraph with distinguished broadsheet dropcap initial...</p>');
              } else {
                execCmd('formatBlock', `<${e.target.value}>`);
              }
              e.target.value = '';
            }}
            defaultValue=""
            className="text-xs bg-white border border-slate-200 rounded-md px-2 py-1 font-semibold text-slate-700"
            title="Paragraph & Heading Styles"
          >
            <option value="" disabled>Format...</option>
            <option value="p">Paragraph</option>
            <option value="h2">Heading 2 (Section)</option>
            <option value="h3">Heading 3 (Subsection)</option>
            <option value="h4">Heading 4 (Subhead)</option>
            <option value="dropcap">Broadsheet Dropcap (¶)</option>
          </select>

          {/* Text Styling */}
          <button
            type="button"
            onClick={() => execCmd('bold')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 font-bold text-xs"
            title="Bold (Ctrl+B)"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            onClick={() => execCmd('italic')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 italic text-xs"
            title="Italic (Ctrl+I)"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            onClick={() => execCmd('underline')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 underline text-xs"
            title="Underline (Ctrl+U)"
          >
            <u>U</u>
          </button>
          <button
            type="button"
            onClick={() => execCmd('strikeThrough')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 line-through text-xs"
            title="Strikethrough"
          >
            S
          </button>

          <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

          {/* Lists */}
          <button
            type="button"
            onClick={() => execCmd('insertUnorderedList')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Bulleted List"
          >
            <span className="material-symbols-outlined text-[16px]">format_list_bulleted</span>
          </button>
          <button
            type="button"
            onClick={() => execCmd('insertOrderedList')}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Numbered List"
          >
            <span className="material-symbols-outlined text-[16px]">format_list_numbered</span>
          </button>

          <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

          {/* Quotes & Editorial Components */}
          <button
            type="button"
            onClick={() =>
              insertHtml(
                '<blockquote class="my-6 pl-4 border-l-4 border-[#2563eb] text-slate-700 italic text-base">\n  "High-impact editorial quote or industry observation."\n  <cite class="block text-xs font-bold text-[#0b1c30] not-italic mt-2">— Source or Industry Leader</cite>\n</blockquote>'
              )
            }
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Pull Quote Block"
          >
            <span className="material-symbols-outlined text-[16px]">format_quote</span>
          </button>

          <button
            type="button"
            onClick={() =>
              insertHtml(
                '<div class="my-6 p-4 bg-[#eff4ff] rounded-xl border border-[#dce9ff] text-xs text-[#0b1c30]">\n  <strong class="text-[#005b7c] block mb-1">Key Empirical Finding:</strong>\n  Data telemetry indicates a 34% shift in zero-click distribution.\n</div>'
              )
            }
            className="px-2 py-1 rounded hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
            title="Insert Telemetry Callout Box"
          >
            <span className="material-symbols-outlined text-[15px] text-[#2563eb]">insights</span>
            <span className="hidden md:inline">Callout</span>
          </button>

          {/* Media & Link Modals */}
          <button
            type="button"
            onClick={() => setShowLinkModal(true)}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Insert Hyperlink"
          >
            <span className="material-symbols-outlined text-[16px]">link</span>
          </button>

          <button
            type="button"
            onClick={() => setShowImageModal(true)}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Insert Image Figure"
          >
            <span className="material-symbols-outlined text-[16px]">image</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTableModal(true)}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
            title="Insert Table Grid"
          >
            <span className="material-symbols-outlined text-[16px]">table_chart</span>
          </button>

          {/* CUSTOM ANY TAG INSERTER */}
          <button
            type="button"
            onClick={() => {
              const sel = window.getSelection()?.toString();
              if (sel) setCustomContent(sel);
              setShowCustomTagModal(true);
            }}
            className="px-2 py-1 rounded bg-[#101b32] text-white hover:bg-slate-800 text-xs font-mono font-bold flex items-center gap-1 shadow-xs ml-1"
            title="Insert ANY custom HTML Tag with classes and attributes"
          >
            <span className="text-[#38bdf8]">&lt;/&gt;</span>
            <span>Custom Tag</span>
          </button>
        </div>

        {/* Word Count Indicator */}
        <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>~{readingTime} min read</span>
        </div>
      </div>

      {/* Main Editing Canvas Area */}
      <div className="relative min-h-[360px] flex-1">
        {/* 1. WYSIWYG Visual Canvas */}
        <div
          ref={visualEditorRef}
          contentEditable={mode === 'visual'}
          onInput={handleVisualInput}
          onBlur={handleVisualInput}
          style={{ minHeight }}
          className={`w-full p-6 focus:outline-none overflow-y-auto font-sans text-base leading-relaxed text-[#0b1c30] prose prose-slate max-w-none ${
            mode === 'visual' ? 'block' : 'hidden'
          }`}
          data-placeholder={placeholder}
        />

        {/* 2. HTML Raw Code Editor */}
        {mode === 'html' && (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ minHeight }}
            placeholder="Type raw HTML markup with any arbitrary tags, classes, and styles..."
            className="w-full h-full p-4 font-mono text-xs leading-relaxed text-slate-900 bg-slate-900/5 focus:outline-none border-0 resize-y"
          />
        )}

        {/* 3. Live Article Preview Mode */}
        {mode === 'preview' && (
          <div
            style={{ minHeight }}
            className="w-full p-6 bg-white overflow-y-auto prose prose-slate max-w-none text-[#0b1c30] leading-relaxed"
          >
            <div className="p-3 mb-6 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500 font-mono">
              Live Article Preview — Formatted as readers will view it on newsfront.io
            </div>
            <div dangerouslySetInnerHTML={{ __html: value || '<p class="text-slate-400 italic">No article content composed yet.</p>' }} />
          </div>
        )}
      </div>

      {/* MODAL 1: Hyperlink Inserter */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowLinkModal(false)} />
          <div className="relative bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 z-10 space-y-4">
            <h4 className="font-headline text-sm font-bold text-[#0b1c30]">Insert Hyperlink</h4>
            <form onSubmit={handleInsertLink} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Link URL *</label>
                <input
                  type="url"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Display Text</label>
                <input
                  type="text"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  placeholder="Optional display anchor"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={linkNewTab}
                  onChange={(e) => setLinkNewTab(e.target.checked)}
                  className="rounded text-[#2563eb]"
                />
                Open in new browser tab
              </label>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#2563eb] text-white rounded-lg text-xs font-bold hover:bg-[#1d4ed8]"
                >
                  Insert Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Image Inserter */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowImageModal(false)} />
          <div className="relative bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 z-10 space-y-4">
            <h4 className="font-headline text-sm font-bold text-[#0b1c30]">Insert Editorial Image Figure</h4>
            <form onSubmit={handleInsertImage} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Image URL *</label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Alt Text</label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Visual description for accessibility"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Caption</label>
                <input
                  type="text"
                  value={imageCaption}
                  onChange={(e) => setImageCaption(e.target.value)}
                  placeholder="Italicized figure caption"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowImageModal(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#2563eb] text-white rounded-lg text-xs font-bold hover:bg-[#1d4ed8]"
                >
                  Insert Figure
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Table Creator */}
      {showTableModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowTableModal(false)} />
          <div className="relative bg-white rounded-2xl max-w-xs w-full p-5 shadow-2xl border border-slate-200 z-10 space-y-4">
            <h4 className="font-headline text-sm font-bold text-[#0b1c30]">Insert Structured Data Table</h4>
            <form onSubmit={handleInsertTable} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Rows</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={tableRows}
                    onChange={(e) => setTableRows(parseInt(e.target.value) || 1)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Columns</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={tableCols}
                    onChange={(e) => setTableCols(parseInt(e.target.value) || 1)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowTableModal(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#2563eb] text-white rounded-lg text-xs font-bold hover:bg-[#1d4ed8]"
                >
                  Insert Table
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Custom Any Tag Inserter */}
      {showCustomTagModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowCustomTagModal(false)} />
          <div className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 z-10 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="font-headline text-sm font-bold text-[#0b1c30] flex items-center gap-1.5">
                <span className="text-[#2563eb]">&lt;/&gt;</span>
                Insert Custom HTML Tag
              </h4>
              <button
                type="button"
                onClick={() => setShowCustomTagModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Insert any valid HTML element with custom Tailwind CSS classes, data attributes, or semantic tags.
            </p>

            <form onSubmit={handleInsertCustomTag} className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Tag *</label>
                  <input
                    type="text"
                    required
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    placeholder="div, span, aside..."
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Quick Tags</label>
                  <div className="flex flex-wrap gap-1">
                    {['div', 'span', 'aside', 'section', 'details', 'kbd', 'mark', 'code'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCustomTag(t)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          customTag === t ? 'bg-[#2563eb] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  CSS Classes (Tailwind / Custom)
                </label>
                <input
                  type="text"
                  value={customClass}
                  onChange={(e) => setCustomClass(e.target.value)}
                  placeholder="e.g. p-4 bg-blue-50 border border-blue-200 rounded-xl"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Extra Attributes (e.g. data-*, id, style)
                </label>
                <input
                  type="text"
                  value={customAttrs}
                  onChange={(e) => setCustomAttrs(e.target.value)}
                  placeholder='e.g. data-telemetry="sensor" id="custom-block"'
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Tag Inner Content
                </label>
                <textarea
                  rows={2}
                  value={customContent}
                  onChange={(e) => setCustomContent(e.target.value)}
                  placeholder="Inner content, text, or nested HTML..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              {/* Live Tag Syntax Preview */}
              <div className="p-2.5 bg-slate-900 rounded-lg text-[11px] font-mono text-[#38bdf8] overflow-x-auto">
                &lt;{customTag || 'div'}{customClass ? ` class="${customClass}"` : ''}{customAttrs ? ` ${customAttrs}` : ''}&gt;
                {customContent || '...'}
                &lt;/{customTag || 'div'}&gt;
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCustomTagModal(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#2563eb] text-white rounded-lg text-xs font-bold hover:bg-[#1d4ed8]"
                >
                  Insert Custom Tag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
