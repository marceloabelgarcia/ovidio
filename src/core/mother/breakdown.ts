import { TypePart } from '../types'
import { Mother } from './index'

export abstract class BreakdownMother extends Mother {
  protected breakdown(place: TypePart): void {
    const parts = Array.isArray(place.type) ? place.type : []
    for (const part of parts) {
      if (Array.isArray(part.type)) this.append(this.branch(part))
      else this.leaf(part)
    }
  }

  protected abstract branch(part: TypePart): Mother
  protected abstract leaf(part: TypePart): void
}
