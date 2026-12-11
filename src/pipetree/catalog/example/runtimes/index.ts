import { Children } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { PipeContainer, pipeContainer } from '~/pipetree/catalog/process/core/pipe-container'
import { command, spawned } from '~/pipetree/catalog/process/core/primitives/process'
import { Log } from '~/pipetree/catalog/process/levels/log'
import { Process } from '~/pipetree/catalog/process/levels/process'
import { ping, pong } from '~/pipetree/catalog/example/runtimes/types'

const born = { name: spawned.name, type: spawned.name }
const ponged: TypePart = { name: pong.name, type: [pong] }
const pingWhenBorn: TypePart = { name: ping.name, type: [born] }
const showWhenBorn: TypePart = { name: 'show', type: [born] }
const showWhenPonged: TypePart = { name: 'show', type: [pong] }

const app: Port = {
  input: { name: 'app', type: [{ name: command.name, type: 'vite' }] },
  relations: { name: 'relation', type: [spawned] },
}

const server: Port = {
  input: { name: 'server', type: [{ name: command.name, type: 'tsx --env-file=.env src/server/main.ts' }] },
  relations: { name: 'relation', type: [ponged] },
  trigger: { name: 'trigger', type: [pingWhenBorn] },
}

const log: Port = {
  trigger: { name: 'trigger', type: [showWhenBorn, showWhenPonged] },
}

export const recipe: Children = [
  { child: Process, port: app },
  { child: Process, port: server },
  { child: Log, port: log },
]

export class Runtimes extends Widget {
  constructor(port: Port = {}) {
    super(new PipeContainer(pipeContainer, port), recipe, port)
  }
}
