import { useEffect, useRef, useState } from 'react'
import {
  ACCEPT_DELAY_MS,
  FORWARD_DELAY_MS,
  NETWORK_OPENING,
  OPENING,
  REPLY_DELAY_MS,
  SCRIPT,
  SCRIPT_NETWORK,
} from '../data/introScript'

/** none -> waiting (with Priya) -> forwarded (Morgan reviewing) -> accepted (Morgan is now 1st degree) */
export type IntroStage = 'none' | 'waiting' | 'forwarded' | 'accepted'

export interface ChatBlock {
  id: number
  from: 'me' | 'morgan'
  time: string
  lines: string[]
}

export type IntroFlow = ReturnType<typeof useIntroFlow>

// Back-to-back messages from the same person share one header, as in the design.
function append(blocks: ChatBlock[], id: number, from: ChatBlock['from'], text: string, time: string) {
  const last = blocks.at(-1)
  if (last && last.from === from) {
    return [...blocks.slice(0, -1), { ...last, lines: [...last.lines, text] }]
  }
  return [...blocks, { id, from, time, lines: [text] }]
}

export function useIntroFlow() {
  const [stage, setStage] = useState<IntroStage>('none')
  const [blocks, setBlocks] = useState<ChatBlock[]>([])
  const [turn, setTurn] = useState(0) // how many scripted messages you have sent
  const [draft, setDraft] = useState('')
  const [replying, setReplying] = useState(false)
  // How the chat started: through Priya's intro, or a direct Add to network request.
  const [origin, setOrigin] = useState<'intro' | 'network'>('intro')
  const script = origin === 'network' ? SCRIPT_NETWORK : SCRIPT
  const nextId = useRef(0)
  const replyTimer = useRef<number | undefined>(undefined)

  // Move the request along on a timer: waiting -> forwarded -> accepted.
  useEffect(() => {
    if (stage === 'waiting') {
      const t = window.setTimeout(() => setStage('forwarded'), FORWARD_DELAY_MS)
      return () => window.clearTimeout(t)
    }
    if (stage === 'forwarded') {
      const t = window.setTimeout(() => {
        setStage('accepted')
        setBlocks([{ id: nextId.current++, from: 'morgan', time: OPENING.time, lines: [OPENING.text] }])
        setTurn(0)
        setDraft(SCRIPT[0].me)
        setOrigin('intro')
      }, ACCEPT_DELAY_MS)
      return () => window.clearTimeout(t)
    }
  }, [stage])

  useEffect(() => () => window.clearTimeout(replyTimer.current), [])

  /** Send one message. The reply (if any) arrives after a short delay. */
  const send = () => {
    const text = draft.trim()
    if (!text || replying || stage !== 'accepted') return
    const step = script[turn]
    const next = script[turn + 1]
    setBlocks((b) => append(b, nextId.current++, 'me', text, step?.time ?? '2:15 pm'))
    setTurn(turn + 1)
    setDraft('')
    if (step?.reply) {
      const reply = step.reply
      setReplying(true)
      replyTimer.current = window.setTimeout(() => {
        setBlocks((b) => append(b, nextId.current++, 'morgan', reply.text, reply.time))
        setReplying(false)
        setDraft(next?.me ?? '')
      }, REPLY_DELAY_MS)
    } else {
      setDraft(next?.me ?? '')
    }
  }

  /** Morgan accepted a direct Add to network request: skip straight to the connected chat. */
  const acceptDirect = () => {
    setOrigin('network')
    setStage('accepted')
    setBlocks([{ id: nextId.current++, from: 'morgan', time: NETWORK_OPENING.time, lines: [NETWORK_OPENING.text] }])
    setTurn(0)
    setDraft(SCRIPT_NETWORK[0].me)
  }

  return {
    stage,
    origin,
    acceptDirect,
    blocks,
    draft,
    setDraft,
    replying,
    send,
    sendIntro: () => setStage('waiting'),
    withdraw: () => setStage('none'),
  }
}
