// render.js
// 이 파일의 역할: state.js의 logs 데이터를 "읽기만" 해서 화면에 그린다.
// 여기서는 절대 logs를 수정하지 않는다. (수정은 항상 state.js의 setLogs를 통해서만)

import { logs } from './state.js';

export function render() {
  const logList = document.querySelector('#log-list');
  const totalTimeSpan = document.querySelector('#total-time');

  // ① 기존에 그려져 있던 리스트를 비운다.
  logList.innerHTML = '';

  // ② logs 배열을 순회하며 <li>를 생성한다. 삭제 버튼도 함께 만든다.
  logs.forEach((log, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${log.task}</span>
      <span>${log.time}분 <button class="del" data-index="${index}">×</button></span>`;
    logList.appendChild(li);
  });

  // ③ 총 집중 시간을 계산해 화면에 반영한다.
  const total = logs.reduce((sum, log) => sum + Number(log.time), 0);
  totalTimeSpan.textContent = total;
}
