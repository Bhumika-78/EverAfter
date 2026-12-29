async function call(path, { method = 'GET', body, token } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, { method, headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { 'X-Edit-Token': token }) }, body: body && JSON.stringify(body) });
  } catch { throw new Error('No connection to the post office. Check your internet and try again.'); }
  const data = res.status === 204 ? {} : await res.json().catch(() => null);
  if (!res.ok || data === null) { const e = new Error(data?.error || 'The post office is not responding. Is the server running?'); e.status = res.status; throw e; }
  return data;
}
export const createLetter = (letter) => call('/letters', { method: 'POST', body: letter });
export const readLetter = (id) => call(`/letters/${encodeURIComponent(id)}`);
export const updateLetter = (id, token, letter) => call(`/letters/${encodeURIComponent(id)}`, { method: 'PUT', body: letter, token });
export const deleteLetter = (id, token) => call(`/letters/${encodeURIComponent(id)}`, { method: 'DELETE', token });
export const aiStatus = () => call('/ai').catch(() => ({ enabled: false }));
export const aiGenerate = (body) => call('/ai', { method: 'POST', body });
