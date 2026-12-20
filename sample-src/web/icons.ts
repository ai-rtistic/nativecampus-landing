import library from '../icons/library.svg'
import arrow from '../icons/arrow-up-right.svg'
import back from '../icons/arrow-back-up.svg'
import bulb from '../icons/bulb.svg'
import check from '../icons/check.svg'
import copy from '../icons/copy.svg'
import erase from '../icons/eraser.svg'
import hand from '../icons/hand-stop.svg'
import help from '../icons/help-circle.svg'
import tidy from '../icons/layout-grid.svg'
import line from '../icons/line.svg'
import link from '../icons/link.svg'
import logout from '../icons/logout.svg'
import smile from '../icons/mood-smile.svg'
import note from '../icons/note.svg'
import oval from '../icons/circle.svg'
import pause from '../icons/player-pause.svg'
import pen from '../icons/pencil.svg'
import photo from '../icons/photo.svg'
import play from '../icons/player-play.svg'
import plus from '../icons/plus.svg'
import pointer from '../icons/pointer.svg'
import refresh from '../icons/refresh.svg'
import square from '../icons/square.svg'
import text from '../icons/text-size.svg'
import trash from '../icons/trash.svg'
import tri from '../icons/triangle.svg'
import users from '../icons/users.svg'
import x from '../icons/x.svg'
import { svg } from './ui'

const RAW = { library, arrow, back, bulb, check, copy, erase, hand, help, tidy, line, link, logout, smile, note, oval, pause, pen, photo, play, plus, pointer, refresh, square, text, trash, tri, users, x }
export type IconName = keyof typeof RAW
export function icon(name: IconName): SVGSVGElement {
  const e = svg(RAW[name].replace(/<!--[\s\S]*?-->/g, ''))
  e.setAttribute('class', 'i')
  e.setAttribute('aria-hidden', 'true')
  return e
}
