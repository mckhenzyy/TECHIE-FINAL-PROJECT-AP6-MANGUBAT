const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// All authored lesson strings are escaped before insertion into the document.
export function renderDiscussion(slide) {
  return `<div class="lesson-discussion"><p>${escape(slide.text)}</p>
    ${slide.syntax?`<section class="syntax-panel"><h3>Syntax</h3><pre><code>${escape(slide.syntax)}</code></pre></section>`:''}
    ${slide.bullets?`<ul class="lesson-points">${slide.bullets.map(item=>`<li>${escape(item)}</li>`).join('')}</ul>`:''}
    ${slide.example?`<section class="worked-example"><h3>Example</h3><pre><code>${escape(slide.example)}</code></pre><div class="expected-output"><h4>Expected output</h4><pre>${escape(slide.output)}</pre></div></section>`:''}
    ${slide.steps?`<section class="walkthrough"><h3>How the code runs</h3><ol>${slide.steps.map(item=>`<li>${escape(item)}</li>`).join('')}</ol></section>`:''}
    ${slide.check?`<section class="self-check"><h3>Check your understanding</h3><p>${escape(slide.check.question)}</p><details><summary>Show explanation</summary><p>${escape(slide.check.answer)}</p></details></section>`:''}
  </div>`;
}
