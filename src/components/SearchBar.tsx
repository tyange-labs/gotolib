import { Search, X } from 'lucide-solid'
import { Show } from 'solid-js'
import { pressReact } from '../ux/core/press'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** 엔터(모바일 키보드의 '검색')를 눌렀을 때 */
  onSubmit?: () => void
  /** 있으면 입력창 오른쪽에 제출 버튼을 보인다(엔터를 모르는 사람·마우스용) */
  submitLabel?: string
  /** 바깥에서 포커스를 줄 수 있게 입력 요소를 넘겨준다 */
  inputRef?: (element: HTMLInputElement) => void
}

export function SearchBar(props: Props) {
  // eslint-disable-next-line solid/reactivity -- props는 누르는 순간에 읽는다(이벤트 핸들러로만 쓰인다).
  const submit = pressReact(() => props.onSubmit?.())

  return (
    <form
      class="searchbar"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        props.onSubmit?.()
      }}
    >
      <Search class="searchbar__icon" size={16} aria-hidden />
      <input
        ref={(element) => props.inputRef?.(element)}
        type="search"
        enterkeyhint="search"
        class="searchbar__input"
        value={props.value}
        onInput={(e) => props.onChange(e.currentTarget.value)}
        placeholder={props.placeholder ?? '검색'}
        aria-label={props.placeholder ?? '검색'}
      />
      <Show when={props.value}>
        <button
          type="button"
          class="searchbar__clear"
          onClick={() => props.onChange('')}
          aria-label="검색어 지우기"
        >
          <X size={16} />
        </button>
      </Show>
      <Show when={props.submitLabel}>
        {/* 한글 조합 중에 누르면 첫 누름이 조합 확정에 쓰여 click이 오지 않는다 → pointerup에서 처리한다(ux/core/press).
            submit 버튼이 아니어도 입력칸이 하나뿐이라 엔터는 그대로 폼을 제출한다. */}
        <button
          type="button"
          class="text-button text-button--strong"
          disabled={!props.value.trim()}
          onPointerUp={submit.onPointerUp}
          onClick={submit.onClick}
        >
          {props.submitLabel}
        </button>
      </Show>
    </form>
  )
}
