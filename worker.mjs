const patches = {
  "/js/app.js": {
    "sha": "bfee5b6dbf5c449c29a58d2b8a04c3baf0e944f3ec7c27ab592147892b4c8b0b",
    "edits": [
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
      ]
    ]
  },
  "/js/db.js": {
    "sha": "d54475fc0487d8b8f2ee8b11dfe9d31cfe17c63d443747e81b861bda3b6cff35",
    "edits": [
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
export default {
  async fetch(request) {
    const patch = patches[new URL(request.url).pathname];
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
    if (hash === patch.sha) {
      const lines = new TextDecoder().decode(bytes).split(/\r?\n/);
      for (const [start,count,insert] of patch.edits) lines.splice(start,count,...insert);
      body = lines.join('\n');
      out.set('X-Ayar-Login-Fix','1');
    }
    return new Response(request.method === 'HEAD' ? null : body,{headers:out});
  }
};

