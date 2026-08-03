// storage.js
// 이 파일의 역할: 브라우저의 로컬스토리지에 데이터를 저장하고 불러오는 것.
// "저장"이라는 하나의 책임만 가진다. 화면을 그리거나 상태를 판단하는 코드는 없다.

export function saveToStorage(logs) {
  localStorage.setItem('focus_logs', JSON.stringify(logs));
}

// 저장된 값이 없으면(처음 실행이면) 빈 배열을 돌려준다.
export function loadFromStorage() {
  const savedData = localStorage.getItem('focus_logs');
  return savedData ? JSON.parse(savedData) : [];
}
