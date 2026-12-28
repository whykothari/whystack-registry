import { mock } from 'claude-code/testing'

export const USAGE = { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
export const PIN = 'Here is the flow:\n\n```mermaid\nflowchart TD\n  A[Cart] --> B[Pay]\n```\n'
export const MAP = `flowchart TD
  web[web.tf] --> net
  subgraph net [network.tf]
    vpc[VPC] --> sub[Subnets]
  end`

type Answer = { deny?: string; result?: unknown }
export const call = async ($: any, input: Record<string, unknown>) => (await $.tool.call(input as never)) as Answer
export const get = async ($: any) => String((await call($, { tool: 'mcp__diagram-pane__diagram_get' })).result)

export function world(on: any, messages: () => unknown[] = () => [
  { role: 'user', text: 'explain checkout', toolUses: [] },
  { role: 'assistant', text: PIN, toolUses: [] },
]) {
  mock.store(on)
  mock.env(on, {})
  mock.clock(on)
  on('session.id', () => ({ value: 's1' }))
  on('ui.panes', () => ({ value: [{ id: 'diagrams', title: 'Diagrams', isPlaced: true }] }))
  on('session.messages', () => ({ value: messages() }))
}
