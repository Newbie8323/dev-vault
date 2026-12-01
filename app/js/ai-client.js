/**
 * Backend AI Proxy client (Zero Secret Leakage).
 */

async function callGeminiApiProxy(contents, model = 'gemini-3.5-flash-lite') {
  const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/ai/chat' : '/api/ai/chat';
  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents, model })
  });
  const resData = await res.json();
  if (!res.ok || resData.error) {
    throw new Error(resData.error?.message || resData.error || 'Lỗi gọi API AI qua máy chủ');
  }
  const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Không nhận được câu trả lời từ AI.');
  return text;
}
