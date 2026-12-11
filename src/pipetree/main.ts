import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { PipeContainer, pipeContainer } from '~/pipetree/core/pipe-container'
import { command } from '~/pipetree/core/primitives/process'
import { Process } from '~/pipetree/levels/process'

const app: Port = {
  input: { name: 'app', type: [{ name: command.name, type: 'vite' }] },
}

const server: Port = {
  input: { name: 'server', type: [{ name: command.name, type: 'tsx watch --env-file=.env src/server/main.ts' }] },
}

new Widget(new PipeContainer(pipeContainer), [
  { child: Process, port: app },
  { child: Process, port: server },
])
