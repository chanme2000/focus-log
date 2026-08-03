// state.js
// 이 파일의 역할: focus-log 앱이 "기억해야 할 데이터(상태)"와
// 그 상태를 바꾸는 유일한 창구를 관리한다.
// 다른 파일은 절대 logs를 직접 수정하지 않고, 반드시 setLogs()를 통해서만 바꾼다.

import { saveToStorage } from './storage.js';
import { render } from './render.js';

// export let 으로 선언하면, 이 값을 가져다 쓰는(import) 다른 파일에서도
// logs가 바뀔 때마다 최신 값을 자동으로 참조하게 된다. (ES모듈의 '살아있는 바인딩')
export let logs = [];

// 새로고침 시 저장된 데이터를 불러와 초기 상태를 세팅할 때만 사용한다.
// (화면을 다시 그리거나 저장하지 않는다 - 앱이 켜지는 순간에만 쓰는 함수이기 때문)
export function initLogs(savedLogs) {
  logs = savedLogs;
}

// 상태를 바꾸는 유일한 창구.
// 새 상태를 받아서 -> 반영하고 -> 저장하고 -> 화면을 다시 그린다.
export function setLogs(nextLogs) {
  logs = nextLogs;
  saveToStorage(logs);
  render();
}
