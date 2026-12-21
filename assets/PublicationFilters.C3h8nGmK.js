import{t as e}from"./react.CD6hyuMb.js";import{t}from"./jsx-runtime.Z10vqQGc.js";var n=e(),r=t();function i({targetId:e,years:t,categories:i,total:a}){let o=(0,n.useId)(),s=(0,n.useId)(),c=(0,n.useId)(),[l,u]=(0,n.useState)(!1),[d,f]=(0,n.useState)(``),[p,m]=(0,n.useState)(`all`),[h,g]=(0,n.useState)(`all`),[_,v]=(0,n.useState)(a),y=d.trim()!==``||p!==`all`||h!==`all`;return(0,n.useEffect)(()=>u(!0),[]),(0,n.useEffect)(()=>{let t=document.getElementById(e);if(!t)return;let r=Array.from(t.querySelectorAll(`[data-publication-item]`)),n=createPublicationMatcher(d,r),i=0;for(let e of r){let t=n(e.dataset.search??``)&&(p===`all`||e.dataset.year===p)&&(h===`all`||e.dataset.type===h);e.hidden=!t,t&&(i+=1)}let a=t.querySelectorAll(`[data-publication-group]`);for(let e of a){let t=e.querySelectorAll(`[data-publication-item]:not([hidden])`).length;e.hidden=t===0;let n=e.querySelector(`[data-publication-group-count]`);n&&(n.textContent=String(t).padStart(2,`0`))}v(i)},[h,d,e,p]),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(`div`,{className:`filter-panel`,"aria-label":`Filter publications`,children:[(0,r.jsxs)(`div`,{className:`filter-panel__search`,children:[(0,r.jsx)(`label`,{htmlFor:o,children:`Search publications`}),(0,r.jsx)(`input`,{id:o,type:`search`,value:d,disabled:!l,placeholder:`Title, author, venue, or topic`,onChange:e=>f(e.target.value)})]}),(0,r.jsxs)(`div`,{className:`filter-panel__selects`,children:[(0,r.jsxs)(`div`,{children:[(0,r.jsx)(`label`,{htmlFor:s,children:`Year`}),(0,r.jsxs)(`select`,{id:s,value:p,disabled:!l,onChange:e=>m(e.target.value),children:[(0,r.jsx)(`option`,{value:`all`,children:`All years`}),t.map(e=>(0,r.jsx)(`option`,{value:e,children:e},e))]})]}),(0,r.jsxs)(`div`,{children:[(0,r.jsx)(`label`,{htmlFor:c,children:`Category`}),(0,r.jsxs)(`select`,{id:c,value:h,disabled:!l,onChange:e=>g(e.target.value),children:[(0,r.jsx)(`option`,{value:`all`,children:`All categories`}),i.map(e=>(0,r.jsx)(`option`,{value:e.value,children:e.label},e.value))]})]})]}),(0,r.jsxs)(`div`,{className:`filter-panel__status`,children:[(0,r.jsxs)(`p`,{"aria-live":`polite`,children:[_,` `,_===1?`publication`:`publications`]}),y&&(0,r.jsx)(`button`,{type:`button`,className:`filter-reset`,onClick:()=>{f(``),m(`all`),g(`all`)},children:`Clear filters`})]})]}),_===0&&(0,r.jsx)(`p`,{className:`filter-empty`,children:`No publications match the current filters.`})]})}export{i as default};
// The cards already index titles, authors, venues, topics and search aliases.
function normalizeSearch(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[\p{Dash_Punctuation}\u00ad\u2212]/gu, "");
}

function createPublicationMatcher(query, cards) {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return () => true;

  // Keep split project names like "LA INR" together, even alongside other keywords.
  const names = new Set(cards.map(card => normalizeSearch(card.id.replace(/^paper-/, ""))));
  const longestName = Math.max(...Array.from(names, name => name.length));
  const terms = [];
  for (let i = 0; i < words.length; i++) {
    let term = words[i];
    let candidate = term;
    for (let j = i + 1; j < words.length && candidate.length < longestName; j++) {
      candidate += words[j];
      if (names.has(candidate)) {
        term = candidate;
        i = j;
      }
    }
    terms.push(term);
  }

  return search => {
    const text = normalizeSearch(search);
    const compact = text.replace(/\s+/g, "");
    return terms.every(term => {
      // C1 is a complete code, not a prefix for C10 through C19.
      if (/^[cju]\d+$/.test(term)) return text.split(/\s+/).includes(term);
      return compact.includes(term);
    });
  };
}
