const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { extractVideoId } = require('../app/lib/youtube');

describe('extractVideoId', () => {
  it('trả về ID khi truyền vào chuỗi 11 ký tự hợp lệ', () => {
    assert.equal(extractVideoId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  });

  it('trích xuất đúng từ URL watch?v= và youtu.be', () => {
    assert.equal(extractVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
    assert.equal(extractVideoId('https://youtu.be/dQw4w9WgXcQ?t=42'), 'dQw4w9WgXcQ');
  });

  it('trích xuất đúng từ URL shorts, live, embed', () => {
    assert.equal(extractVideoId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
    assert.equal(extractVideoId('https://www.youtube.com/live/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
    assert.equal(extractVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  });

  it('trả về null với input rỗng hoặc không hợp lệ', () => {
    assert.equal(extractVideoId(''), null);
    assert.equal(extractVideoId(null), null);
    assert.equal(extractVideoId('https://example.com/video'), null);
  });
});
