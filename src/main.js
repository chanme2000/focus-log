// main.js
// 이 파일의 역할: 조립 담당. 코드를 직접 만들지 않고,
// 나뉘어 있는 각 파일의 기능을 가져와(import) 연결하기만 한다.
// "이 앱이 어떻게 시작되고 어떤 이벤트를 가지는가"를 한눈에 보려면 이 파일만 보면 된다.

import { logs, setLogs, initLogs } from './state.js';
import { render } from './render.js';
import { loadFromStorage } from './storage.js';
import { fetchQuote } from './api.js';

// ────────────────────────────────
// [1] 앱 초기 실행
// 저장된 로그를 불러와 상태를 세팅하고, 화면을 그리고, 명언을 가져온다.
// ────────────────────────────────
initLogs(loadFromStorage());
render();
fetchQuote();

// ────────────────────────────────
// [2] 등록 이벤트
// ────────────────────────────────
const logForm = document.querySelector('#log-form');

logForm.addEventListener('submit', function (event) {
  // 브라우저의 기본 새로고침 동작을 막는다.
  event.preventDefault();

  const taskInput = document.querySelector('#task-input');
  const timeInput = document.querySelector('#time-input');
  const newLog = { task: taskInput.value, time: timeInput.value };

  // logs를 직접 push하지 않는다. 반드시 setLogs를 통해서만 상태를 바꾼다.
  setLogs([...logs, newLog]);

  taskInput.value = '';
  timeInput.value = '';
});

// ────────────────────────────────
// [3] 삭제 이벤트 (이벤트 위임)
// li 하나하나에 리스너를 달지 않고, 부모인 #log-list에 한 번만 리스너를 단다.
// ────────────────────────────────
document.querySelector('#log-list').addEventListener('click', function (event) {
  if (event.target.classList.contains('del')) {
    const index = Number(event.target.dataset.index);
    setLogs(logs.filter((log, i) => i !== index));
  }
});
