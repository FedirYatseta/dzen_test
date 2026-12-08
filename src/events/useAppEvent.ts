import { useEffect, useRef } from 'react'
import { subscribe, type EventType, type EventMap } from './bus.ts'

export const useAppEvent = <Type extends EventType>(
  type: Type,
  handler: (payload: EventMap[Type]) => void,
) => {
  const handlerRef = useRef(handler)
  handlerRef.current = handler

  useEffect(() => subscribe(type, (payload) => {
    handlerRef.current(payload)
  }), [type])
}
