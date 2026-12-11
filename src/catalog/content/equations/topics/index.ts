import { Children } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ContentContainer } from 'catalog/content/core/content-container'
import { actions, divide, divided, segment, segmented, vectorize, vectorized } from 'catalog/content/core/types'
import { Divide } from 'catalog/content/operators/divide'
import { Segment } from 'catalog/content/operators/segment'
import { Vectorize } from 'catalog/content/operators/vectorize'

export const text: TypePart = { name: 'text', type: 'string' }
export const sentences: TypePart = { name: 'sentences', type: [text] }
export const vectors: TypePart = { name: 'vectors', type: [sentences] }
export const chunks: TypePart = { name: 'chunks', type: [vectors] }

const chunk = { name: actions.chunk.verb, type: actions.chunk.verb }
const chunkWhenChunk = { name: actions.chunk.verb, type: [chunk] }
const divideWhenChunk = { name: actions.divide.verb, type: [chunk] }
const vectorizeWhenDivided = { name: actions.vectorize.verb, type: [divide] }
const segmentWhenVectorized = { name: actions.segment.verb, type: [vectorize] }
const chunkedWhenSegmented = { name: actions.chunk.finished, type: [segment] }

export const recipe: Children = [
  { child: Divide, port: { input: sentences, trigger: { name: 'trigger', type: [divideWhenChunk] }, relations: { name: 'relation', type: [divided] } } },
  { child: Vectorize, port: { input: vectors, trigger: { name: 'trigger', type: [vectorizeWhenDivided] }, relations: { name: 'relation', type: [vectorized] } } },
  { child: Segment, port: { input: chunks, trigger: { name: 'trigger', type: [segmentWhenVectorized] }, relations: { name: 'relation', type: [segmented] } } },
]

export const topicsPort: Port = {
  trigger: { name: 'trigger', type: [chunkWhenChunk] },
  relations: { name: 'relation', type: [chunkedWhenSegmented] },
}

export class Topics extends Widget {
  constructor(port: Port = {}) {
    super(new ContentContainer(port), recipe, port)
  }
}
