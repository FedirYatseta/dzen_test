export type EventMap = {
  'auth:unauthorized': void
  'order:deleted': { id: number }
}

export type EventType = keyof EventMap

type Handler<Type extends EventType> = (payload: EventMap[Type]) => void

const listeners = new Map<EventType, Set<Handler<EventType>>>()

export const publish = <Type extends EventType>(
  type: Type,
  ...args: EventMap[Type] extends void ? [] : [payload: EventMap[Type]]
) => {
  const payload = args[0] as EventMap[Type]
  listeners.get(type)?.forEach((handler) => {
    ;(handler as Handler<Type>)(payload)
  })
}

export const subscribe = <Type extends EventType>(type: Type, handler: Handler<Type>) => {
  const group = listeners.get(type) ?? new Set<Handler<EventType>>()
  group.add(handler as Handler<EventType>)
  listeners.set(type, group)

  return () => {
    group.delete(handler as Handler<EventType>)
  }
}
