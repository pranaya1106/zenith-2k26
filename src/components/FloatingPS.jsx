import { ArrowUpRight } from './ui/Icons'
import './FloatingPS.css'

/** Always-visible shortcut to the problem statements, pinned bottom-right. */
export default function FloatingPS() {
  return (
    <a className="float-ps" href="/problem-statements/">
      Problem statements
      <ArrowUpRight />
    </a>
  )
}
