// واجهة الإدارة الجديدة (إصلاحات الواجهة وثيم رأس السنة). تُقدَّم فقط فوق نفس ملفات الأساس المعروفة.
import appJs from './newyear/app.js.txt';
import styleCss from './newyear/style.css.txt';

const patches = {
  "/js/app.js": {
    "sha": "bfee5b6dbf5c449c29a58d2b8a04c3baf0e944f3ec7c27ab592147892b4c8b0b",
    "edits": [
      [
        3431,
        34,
        [
          "  const tbody = v.querySelector('.table-wrap table tbody');",
          "  if (!tbody) return;",
          "  const bindSales = root => {",
          "    $$('[data-print]', root).forEach(b => b.onclick = () => printReceipt(S().sales.find(x => x.id === b.dataset.print)));",
          "    $$('[data-ret-items-toggle]', root).forEach(b => b.onclick = () => {",
          "      const panel = b.closest('tr')?.nextElementSibling;",
          "      if (!panel?.matches('[data-ret-items-panel]')) return;",
          "      if (!panel.querySelector('[data-return-sale-item]')) {",
          "        const x = list.find(item => String(item.id) === panel.dataset.retItemsPanel);",
          "        if (!x) return;",
          "        const canReturnInvoice = canManage() && !x.pending && DB.online && !DB.isOffline;",
          "        const options = panel.querySelector('.sale-return-panel');",
          "        options.innerHTML = `        <p class=\"small muted\">اختار الصنف الذي تريد إرجاعه؛ تبقى بقية الأصناف في الفاتورة.</p>",
          "        <div class=\"sale-return-options\">${x.items.map((item, index) => `<div class=\"sale-return-option\"><div class=\"sale-return-copy\"><b>${esc(item.name)}</b><small>${esc(item.qty)} ${esc(item.unitLabel || 'وحدة')} • ${money((Number(item.qty) || 0) * (Number(item.price) || 0))}</small></div>",
          "          <button class=\"btn sm danger\" type=\"button\" data-return-sale-item=\"${esc(x.id)}\" data-return-item-index=\"${index}\" ${canReturnInvoice ? '' : 'disabled'}>${I.undo} إرجاع الصنف</button></div>`).join('')}</div>",
          "`;",
          "        bindSales(options);",
          "      }",
          "      panel.hidden = !panel.hidden;",
          "      b.setAttribute('aria-expanded', String(!panel.hidden));",
          "    });",
          "    $$('[data-return-sale-item]', root).forEach(b => b.onclick = () => {",
          "      const sale = S().sales.find(x => x.id === b.dataset.returnSaleItem);",
          "      const itemIndex = Number(b.dataset.returnItemIndex), item = sale?.items?.[itemIndex];",
          "      if (!sale || !item) return toast('تغيرت بيانات الفاتورة؛ حدّث المبيعات واختر الصنف من جديد', true);",
          "      if (sale.pending) return toast('هذه الفاتورة لم تُرفع بعد — انتظر عودة الاتصال ثم أرجع الصنف', true);",
          "      if (!DB.online || DB.isOffline) return toast('إرجاع الصنف يحتاج اتصالاً بالخادم', true);",
          "      const quantity = `${item.qty} ${item.unitLabel || 'وحدة'}`;",
          "      confirmBox(`إرجاع ${esc(item.name)} (${esc(quantity)}) من الفاتورة #${esc(sale.no)} إلى المخزون؟ سيتم تعديل إجمالي الفاتورة وتبقى بقية الأصناف.`, async () => {",
          "        b.disabled = true;",
          "        try {",
          "          const result = await DB.returnSale(sale.id, { itemIndex, item });",
          "          renderSales(v);",
          "          toast(result.invoiceReturned ? 'تم إرجاع الصنف؛ لم يبقَ أصناف في الفاتورة' : 'تم إرجاع الصنف وحده وبقيت بقية الفاتورة');",
          "        } catch (error) { b.disabled = false; toast(error.message, true); }",
          "      }, 'إرجاع الصنف');",
          "    });",
          "    $$('[data-ret]', root).forEach(b => b.onclick = () => {",
          "      const sale = S().sales.find(x => x.id === b.dataset.ret);",
          "      if (!sale) return;",
          "      if (sale.pending) return toast('هذه الفاتورة تمت بدون إنترنت ولم تُرفع بعد — انتظر عودة الاتصال ثم أرجعها', true);",
          "      if (!DB.online || DB.isOffline) return toast('إرجاع الفاتورة يحتاج اتصالاً بالخادم', true);",
          "      confirmBox(`إرجاع الفاتورة #${sale.no} وإعادة الكميات إلى المخزون؟`, async () => {",
          "        b.disabled = true;",
          "        try { await DB.returnSale(sale.id); renderSales(v); toast('تم إرجاع الفاتورة وكل كمياتها للمخزون'); }",
          "        catch (error) { b.disabled = false; toast(error.message, true); }",
          "      }, 'إرجاع');",
          "    });",
          "  };",
          "  const saleRow = x => {",
          "      const canReturnInvoice = canManage() && !x.pending && DB.online && !DB.isOffline;",
          "      const returnItemPanel = canManage() && x.items.length > 1 ? `<tr class=\"sale-return-panel-row\" data-ret-items-panel=\"${esc(x.id)}\" hidden><td colspan=\"9\" data-label=\"\"><div class=\"sale-return-panel\" id=\"sale-return-items-${esc(x.id)}\">",
          "      </div></td></tr>` : '';",
          "      return `<tr><td data-label=\"#\"><b>${esc(x.no)}</b>${x.returns?.length ? ' <span class=\"badge warn\" title=\"تم إرجاع أصناف من الفاتورة\">مرتجع جزئياً</span>' : ''}${x.pending ? ' <span class=\"badge warn\" title=\"تمت بدون إنترنت — بانتظار الرفع\">⏳</span>' : x.offline ? ' <span class=\"badge\" title=\"بيعت أثناء انقطاع الإنترنت\">أوفلاين</span>' : ''}</td><td data-label=\"التاريخ\">${fmtDT(x.date)}</td><td data-label=\"الأصناف\" class=\"small\">${x.items.map(i => `${esc(i.name)} ×${i.qty}${i.unitLabel ? ` ${esc(i.unitLabel)}` : ''}`).join('، ') || '—'}${x.returns?.flatMap(r => r.items || []).map(i => `<div class=\"text-danger small\">${I.undo} مسترجع: ${esc(i.name)} ×${esc(i.qty)} ${esc(i.unitLabel)}</div>`).join('') || ''}</td><td data-label=\"الزبون\" class=\"small\">${esc(x.customerName) || '—'}</td><td data-label=\"الكاشير\" class=\"small\">${esc(x.userName) || '—'}</td><td data-label=\"الدفع\"><span class=\"badge ${x.method === 'آجل' ? 'danger' : ''}\">${esc(x.method)}</span>${x.due ? `<div class=\"small\" style=\"color:var(--danger)\">دين ${money(x.due)}</div>` : ''}</td><td data-label=\"الزيادة على المجموع\">${saleExtraAmount(x) ? money(saleExtraAmount(x)) : '—'}</td><td data-label=\"الإجمالي\"><b>${money(x.total)}</b></td>",
          "      <td data-label=\"\"><div class=\"row\" style=\"flex-wrap:nowrap\"><button class=\"btn sm icon\" data-print=\"${esc(x.id)}\">${I.print}</button>${canManage() ? `${x.items.length > 1 ? `<button class=\"btn sm ghost\" type=\"button\" data-ret-items-toggle aria-expanded=\"false\" aria-controls=\"sale-return-items-${esc(x.id)}\" ${canReturnInvoice ? '' : 'disabled'}>إرجاع صنف</button>` : ''}<button class=\"btn sm icon danger\" data-ret=\"${esc(x.id)}\" title=\"إرجاع الفاتورة كاملة للمخزون\" ${canReturnInvoice ? '' : 'disabled'}>${I.undo}</button>` : ''}</div></td></tr>${returnItemPanel}`;",
          "",
          "  };",
          "  // Keep the first screen responsive. Parse off the live table, then commit in",
          "  // larger groups to avoid reflowing all preceding rows on each animation frame.",
          "  let cursor = 0, nextFlush = 40;",
          "  const pending = document.createDocumentFragment();",
          "  const appendSales = () => {",
          "    if (!tbody.isConnected) return;",
          "    const end = Math.min(list.length, nextFlush, cursor + 400);",
          "    const chunk = document.createElement('tbody');",
          "    chunk.innerHTML = list.slice(cursor, end).map(saleRow).join('');",
          "    bindSales(chunk);",
          "    pending.append(...chunk.children);",
          "    cursor = end;",
          "    if (cursor === nextFlush || cursor === list.length) {",
          "      tbody.append(pending);",
          "      nextFlush = cursor === 40 ? 800 : cursor + 3200;",
          "    }",
          "    if (cursor < list.length) requestAnimationFrame(appendSales);",
          "  };",
          "  appendSales();"
        ]
      ],
      [
        3388,
        10,
        [
          "</tbody></table>` : '<div class=\"empty\">لا توجد فواتير في هذه الفترة</div>'}</div>`;"
        ]
      ],
      [
        3239,
        1,
        [
          "  const countBody = body.querySelector('tbody');",
          "  countBody.oninput = event => {",
          "    if (event.target.matches('[data-count]')) { updDiff(event.target); progress(); }",
          "  };",
          "  for (const inp of countBody.querySelectorAll('[data-count]:not([value=\"\"])')) updDiff(inp);"
        ]
      ],
      [
        3217,
        1,
        [
          "    const cell = inp.closest('tr').querySelector('[data-diff]'), sys = +inp.dataset.sys;"
        ]
      ],
      [
        3212,
        3,
        [
          "    <td data-label=\"المنتج\"><div class=\"row\" style=\"flex-wrap:nowrap\">${thumb(p)}<b>${esc(p.name)}</b></div></td><td data-label=\"الدفعة\" class=\"small\">${esc(b.batchNo) || '—'}</td>",
          "    <td data-label=\"الانتهاء\"><span class=\"badge ${e.cls}\">${b.expiry ? fmtDate(b.expiry) : 'بدون'}</span></td><td data-label=\"بالنظام\"><b>${esc(stockLabel(p, b.qty))}</b></td>",
          "    <td data-label=\"الفعلي\"><input style=\"width:90px\" data-count=\"${esc(b.id)}\" data-sys=\"${b.qty}\" inputmode=\"numeric\" aria-label=\"الكمية الفعلية ل ${esc(p.name)} بوحدة ${esc(p.subUnit || p.unit || 'وحدة')}\" value=\"${counts[b.id] ?? ''}\"><span class=\"small muted\">${esc(p.subUnit || p.unit || 'وحدة')}</span></td><td data-label=\"الفرق\" data-diff=\"${esc(b.id)}\">—</td></tr>`; }).join('')}"
        ]
      ],
      [
        759,
        0,
        [
          "  return true;"
        ]
      ],
      [
        731,
        3,
        [
          "      if (await startSession(user)) toast(`أهلاً ${me.name} 👋`);",
          "    } catch (err) { beep(false); toast(err.message, true); $('#l-pass')?.select(); }"
        ]
      ],
      [
        623,
        1,
        [
          "    for (const td of $$('tbody tr > td:not([data-label])', t)) td.setAttribute('data-label', heads[td.cellIndex] || '');"
        ]
      ],
      [
        111,
        2,
        [
          "const dayFormat = new Intl.DateTimeFormat('en-GB');",
          "const fmtDate = d => {",
          "  if (!d) return '—';",
          "  const date = new Date(d);",
          "  return Number.isNaN(date.getTime()) ? 'Invalid Date' : dayFormat.format(date);",
          "};",
          "const saleDateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'short', timeStyle: 'short' });",
          "const fmtDT = d => { const date = new Date(d); return Number.isNaN(date.getTime()) ? 'Invalid Date' : saleDateFormat.format(date); };"
        ]
      ],
      [
        106,
        1,
        [
          "const amountFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });",
          "const money = v => `${amountFormat.format(Number(v || 0))} ${esc(S()?.settings.currency || '')}`;"
        ]
      ]
    ]
  },
  "/js/db.js": {
    "sha": "d54475fc0487d8b8f2ee8b11dfe9d31cfe17c63d443747e81b861bda3b6cff35",
    "edits": [
      [
        565,
        1,
        [
          "          applyRecord(rec, !!fresh); changed = true;"
        ]
      ],
      [
        563,
        1,
        [
          "          const fresh = rec.coll === 'sales' && !s && !rec.deleted && rec.data && String(rec.data.id) === rec.id && !saleIds.has(rec.id);",
          "          if (fresh) saleIds.add(rec.id);",
          "          const cur = s ? localJSON(rec.coll, rec.id) : null;"
        ]
      ],
      [
        560,
        0,
        [
          "        const saleIds = new Set(state.sales.map(item => String(item.id)));"
        ]
      ],
      [
        353,
        7,
        [
          "      const session = state;",
          "      // A bounded queue replaces fixed waves. Apply responses strictly in page order.",
          "      let offset = 0, total = productTotal, next = 0;",
          "      const pending = new Map();",
          "      const controller = new AbortController();",
          "      const queue = () => {",
          "        while (pending.size < 5 && next < Math.max(total, 1)) {",
          "          const start = next;",
          "          next += 100;",
          "          pending.set(start, api('/api/products?limit=100&offset=' + start + '&filter=all',",
          "            { signal: controller.signal }).then(page => ({page}), error => ({error})));",
          "        }",
          "      };",
          "      try {",
          "        queue();",
          "        do {",
          "          const result = await pending.get(offset);",
          "          if (state !== session || offline) throw new Error('تغيّر الاتصال أثناء التحميل؛ أعد المحاولة');",
          "          if (result.error) throw result.error;",
          "          pending.delete(offset);",
          "          const page = mergeProductPage(result.page, { safeOffset: offset, safeLimit: 100 });",
          "          total = page.productTotal;",
          "          if (!page.products.length && offset < total) throw new Error('تعذر تحميل صفحات المنتجات كاملة؛ أعد المحاولة');",
          "          offset += page.products.length;",
          "          if (offset < total && page.products.length !== 100) {",
          "            pending.clear();",
          "            next = offset;",
          "          }",
          "          queue();",
          "        } while (offset < total);",
          "      } finally { controller.abort(); }"
        ]
      ],
      [
        329,
        1,
        [
          "    return mergeProductPage(response, { q, barcode, category, filter, ids, quickSales, safeLimit, safeOffset });",
          "  }",
          "  function mergeProductPage(response, { q = '', barcode = '', category = '', filter = 'all', ids = [], quickSales = false, safeLimit, safeOffset }) {",
          "    for (const record of response.records || []) if (!hasLocalProductChanges(record.id)",
          "      && !(synced.get(key('products', record.id))?.v > record.v)) applyRecord(record);"
        ]
      ],
      [
        267,
        1,
        [
          "    synced.set(key(coll, id), { v: rec.v, json: rec.deleted ? null : knownNew ? JSON.stringify(rec.data) : localJSON(coll, id), deleted: !!rec.deleted });"
        ]
      ],
      [
        259,
        1,
        [
          "      const arr = state[coll], idx = knownNew ? -1 : arr.findIndex(x => String(x.id) === id);"
        ]
      ],
      [
        251,
        1,
        [
          "  function applyRecord(rec, knownNew = false) {"
        ]
      ],
      [
        108,
        1,
        [
          "  const SNAP_READ_MS = 4000;",
          "  async function readSnap() {",
          "    if (snapCache !== undefined) return snapCache;",
          "    let timer;",
          "    try {",
          "      const snapshot = await Promise.race([",
          "        idb.get(SNAP_KEY),",
          "        new Promise(resolve => { timer = setTimeout(() => resolve(undefined), SNAP_READ_MS); })",
          "      ]);",
          "      // لا نخزّن انتهاء المهلة حتى تتاح إعادة القراءة، ولا نعيد نسخة بعد الخروج.",
          "      if (snapCache === undefined && snapshot !== undefined) snapCache = snapshot;",
          "      return snapCache ?? null;",
          "    } finally {",
          "      clearTimeout(timer);",
          "    }",
          "  }"
        ]
      ]
    ]
  }
};
// ملف كامل بديل: يُستعمل فقط إذا طابقت بصمة الأساس، وإلا يمر ملف الموقع كما هو
const replacements = {
  '/js/app.js': appJs,
  '/css/style.css': styleCss
};
patches['/css/style.css'] = { sha: '777c047339475b3760713f1296e022562b44c4fd2d43eebc685e688ef1a87829', edits: [] };

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const patch = patches[pathname];
    if (!patch || !['GET','HEAD'].includes(request.method)) return fetch(request);
    const headers = new Headers(request.headers);
    for (const key of ['if-none-match','if-modified-since','range','if-range']) headers.delete(key);
    const response = await fetch(new Request(request.url, {headers, redirect:'manual'}));
    if (response.status !== 200) return response;
    const bytes = await response.arrayBuffer();
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
      b => b.toString(16).padStart(2,'0')).join('');
    const out = new Headers(response.headers);
    for (const key of ['content-length','content-encoding','etag','last-modified','accept-ranges']) out.delete(key);
    let body = bytes;
    if (hash === patch.sha && replacements[pathname] !== undefined) {
      body = replacements[pathname];
      out.set('X-Ayar-Login-Fix','1');
    } else if (hash === patch.sha) {
      const lines = new TextDecoder().decode(bytes).split(/\r?\n/);
      for (const [start,count,insert] of patch.edits) lines.splice(start,count,...insert);
      body = lines.join('\n');
      out.set('X-Ayar-Login-Fix','1');
    }
    return new Response(request.method === 'HEAD' ? null : body,{headers:out});
  }
};

