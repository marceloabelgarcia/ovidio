import { TypePart } from 'core/types'

type Fill<Slot> = Slot extends { name: infer Name; type: readonly { name: infer Option }[] }
  ? { name: Name; type: Option }
  : Slot extends { name: infer Name; type: string }
    ? { name: Name; type: string }
    : never

type Slots<Contract> = Contract extends { type: readonly (infer Slot)[] } ? Slot : never

export type Channels<Contract, Sensed, Order extends string> = {
  input?: { name: string; type: Fill<Slots<Contract>>[] }
  relations?: { name: string; type: { name: string; type: Sensed[] }[] }
  trigger?: { name: string; type: { name: Order; type: TypePart[] }[] }
}
