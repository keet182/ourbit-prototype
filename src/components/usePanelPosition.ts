import { useLayoutEffect, useRef } from 'react'

/** Space between the node's edge and the profile card, the same for every node. */
const GAP = 32
const EDGE_MARGIN = 16
const NAV_HEIGHT = 96

/**
 * Places a profile card next to its node: to the right with a fixed gap, or to the left when there is
 * no room, and vertically centred on the node (kept below the nav and inside the screen).
 * `zoom` is the card's CSS zoom, because left/top are scaled by it.
 */
export function usePanelPosition(nodeId: string, zoom = 1) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const place = () => {
      const panel = ref.current
      const node = document.querySelector(`[data-node-id="${nodeId}"]`)
      const parent = panel?.offsetParent
      if (!panel || !node || !parent) return
      const n = node.getBoundingClientRect()
      const p = parent.getBoundingClientRect()
      const { width, height } = panel.getBoundingClientRect()

      let left = n.right - p.left + GAP
      if (left + width > p.width - EDGE_MARGIN) left = n.left - p.left - GAP - width
      left = Math.max(EDGE_MARGIN, left)

      const centre = n.top - p.top + n.height / 2
      const visibleHeight = Math.min(p.height, window.innerHeight)
      const maxTop = Math.max(NAV_HEIGHT, visibleHeight - height - EDGE_MARGIN)
      const top = Math.min(maxTop, Math.max(NAV_HEIGHT, centre - height / 2))

      panel.style.left = `${left / zoom}px`
      panel.style.top = `${top / zoom}px`
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [nodeId, zoom])

  return ref
}
