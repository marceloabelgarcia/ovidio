import primitive from 'catalog/html/core'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import type { Child } from 'core/mother'
import type { DisplayPort } from './types'


export class Display extends Widget {


  constructor(port: Port = {}) {
    super(new primitive.View(port), [], port)
  }
}

export const display = (port: DisplayPort = {}): Child => ({ child: Display, port })
