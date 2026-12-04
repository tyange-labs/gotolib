// 디자인 시스템(@tyange-labs/design-system) recipes/core에서 복사했다. 고칠 때는 디자인 시스템 쪽도 함께 고친다.
// 버튼 누름 처리. click 대신 pointerup으로 처리하되, 비활성과 키보드를 지킨다.
//
// 왜 pointerup인가(콘솔 로그로 확인한 사실): 한글처럼 조합 입력 중에 입력칸 밖의 버튼을 누르면, 브라우저(특히 macOS)가 그 첫 누름을
// "조합 확정"에 써 버려 pointerdown·mousedown이 버튼까지 오지 않고 pointerup만 온다. click도 생기지 않는다 → "첫 클릭이 헛돈다".
// mousedown을 막거나(preventDefault) 입력을 즉시 반영해도 이 경우는 못 막는다. pointerup은 오므로 그걸로 처리한다.
//
// 주의 두 가지:
//  1. 비활성(disabled) 버튼은 click만 막히고 pointerup은 그대로 온다 → 직접 건너뛴다(안 그러면 비활성인데 동작한다).
//  2. 키보드(Enter/Space)는 pointerup이 없고 click만 온다. 키보드로 낸 click은 detail이 0이고 마우스·터치는 1 이상이라 둘이 겹치지 않는다.
const enabled = (e: Event) => !(e.currentTarget as HTMLButtonElement | null)?.disabled;

/** Vue: <button v-bind="press(() => pick(id))"> (이벤트 이름이 소문자 onPointerup). */
export const press = (run: () => void) => ({
  onPointerup: (e: PointerEvent) => e.button === 0 && enabled(e) && run(),
  onClick: (e: MouseEvent) => e.detail === 0 && enabled(e) && run(),
});

/** React: <button {...pressReact(() => pick(id))}> (onPointerUp). Solid는 onPointerUp/onClick으로 같은 핸들러를 직접 연결한다. */
export const pressReact = (run: () => void) => {
  const p = press(run);
  return { onPointerUp: p.onPointerup, onClick: p.onClick };
};

/** 입력칸 옆 버튼을 마우스로 눌러도 입력칸이 포커스를 잃지 않게 한다(<button @mousedown="keepFocus">). 조합 중 글자가 그 순간 확정되는 일을 줄인다. */
export const keepFocus = (e: Event) => e.preventDefault();
