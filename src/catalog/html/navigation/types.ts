import { Port, TypePart } from 'core/types'
import type { Child } from 'core/mother'

export type Leaf = TypePart & { type: 'icon' | 'label' | 'description' }
export type Route = TypePart & { name: `/${string}`, type: (Leaf | Route)[] }
export type RoutePort = Port & { input: Route }
export type Page = Child & { port: RoutePort }
