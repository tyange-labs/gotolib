// 디자인 시스템(@tyange-labs/design-system) recipes/core에서 복사했다. 고칠 때는 디자인 시스템 쪽도 함께 고친다.
// press는 DOM 이벤트 타입을 쓰는데 tests는 DOM lib 없이 타입 검사된다(tsconfig.node.json).
/// <reference lib="dom" />
import { describe, expect, it, mock } from "bun:test";
import { press } from "../../src/ux/core/press";

const ev = (init: Record<string, unknown>, disabled = false) => ({ currentTarget: { disabled }, ...init }) as never;

describe("press", () => {
  it("마우스·터치는 pointerup에서 한 번 실행하고, 이어지는 click(detail ≥ 1)은 무시한다", () => {
    const run = mock(() => {});
    const h = press(run);
    h.onPointerup(ev({ button: 0 }));
    h.onClick(ev({ detail: 1 }));
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("조합 직후처럼 pointerup만 와도 실행한다", () => {
    const run = mock(() => {});
    press(run).onPointerup(ev({ button: 0 }));
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("키보드는 click(detail 0)으로 실행한다", () => {
    const run = mock(() => {});
    press(run).onClick(ev({ detail: 0 }));
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("비활성 버튼은 pointerup이 와도 실행하지 않는다", () => {
    const run = mock(() => {});
    const h = press(run);
    h.onPointerup(ev({ button: 0 }, true));
    h.onClick(ev({ detail: 0 }, true));
    expect(run).not.toHaveBeenCalled();
  });

  it("오른쪽 버튼은 무시한다", () => {
    const run = mock(() => {});
    press(run).onPointerup(ev({ button: 2 }));
    expect(run).not.toHaveBeenCalled();
  });
});
