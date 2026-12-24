const r=t=>t<=31||t>=127&&t<=159;function o(t){if(t==null)return null;let n="";for(const l of String(t))r(l.codePointAt(0))||(n+=l);return n=n.trim(),n&&/^https?:\/\//i.test(n)?n:null}export{o as s};
