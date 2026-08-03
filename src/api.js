// api.js
// 이 파일의 역할: 외부 서버와의 통신만 담당한다.
// 이 파일도 logs 상태와는 무관하다. "명언 가져오기"라는 책임 하나만 진다.

export async function fetchQuote() {
  const quoteBox = document.querySelector('#quote-box');
  try {
    quoteBox.textContent = '명언을 불러오는 중...';
    const response = await fetch('https://dummyjson.com/quotes/random');

    if (!response.ok) {
      throw new Error('서버 응답에 문제가 있습니다.');
    }

    const data = await response.json();
    quoteBox.textContent = `"${data.quote}" - ${data.author}`;
  } catch (error) {
    quoteBox.textContent = '명언을 가져오지 못했습니다.';
    console.error('명언 로딩 실패:', error);
  }
}
