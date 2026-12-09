(function(root){'use strict';
function reorder(items,from,to){const next=items.slice();if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=next.length||to>=next.length)return next;const [item]=next.splice(from,1);next.splice(to,0,item);return next}
function pageCount(count,perPage){const n=Math.max(1,Math.floor(Number(perPage)||1));return Math.ceil(Math.max(0,Number(count)||0)/n)}
function gridColumns(perPage){return Math.ceil(Math.sqrt(Math.max(1,Math.floor(Number(perPage)||1))))}
root.SPPPrintCore=Object.freeze({reorder,pageCount,gridColumns});
})(globalThis);