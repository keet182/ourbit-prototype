import { useEffect, useState } from 'react'
import { NETWORK_ACCEPT_DELAY_MS } from '../data/introScript'

/** Add to network: none -> pending -> accepted (Morgan accepts after a short wait). */
export type NetworkStage = 'none' | 'pending' | 'accepted'

export function useNetworkRequest() {
  const [stage, setStage] = useState<NetworkStage>('none')
  const [note, setNote] = useState('')

  useEffect(() => {
    if (stage !== 'pending') return
    const t = window.setTimeout(() => setStage('accepted'), NETWORK_ACCEPT_DELAY_MS)
    return () => window.clearTimeout(t)
  }, [stage])

  return {
    stage,
    note,
    send: (text: string) => {
      setNote(text)
      setStage('pending')
    },
    withdraw: () => setStage('none'),
  }
}
export type NetworkRequest = ReturnType<typeof useNetworkRequest>
