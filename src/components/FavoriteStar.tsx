import { Star } from 'lucide-solid'
import { useApp } from '../context/appContext'
import type { Library } from '../lib/libraryApi'

/** 자주 가는 도서관 추가/제거 토글 (★/☆) */
export function FavoriteStar(props: { library: Library }) {
  const { favorites } = useApp()
  const active = () => favorites.isFavorite(props.library.libCode)

  return (
    <button
      type="button"
      class="icon-button tl-press"
      aria-pressed={active()}
      aria-label={
        active() ? '자주 가는 도서관에서 제거' : '자주 가는 도서관에 추가'
      }
      title={active() ? '자주 가는 도서관에서 제거' : '자주 가는 도서관에 추가'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        favorites.toggle(props.library)
      }}
    >
      <Star size={16} fill={active() ? 'currentColor' : 'none'} />
    </button>
  )
}
