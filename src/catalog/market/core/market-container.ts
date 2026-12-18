import { Mother } from 'core/mother'
import { Port, TypePart } from 'core/types'

export class MarketContainer extends Mother {
  public readonly place: TypePart

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    this.place = place
  }

  append(_child: Mother): void {}
}
