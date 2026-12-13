import type { ComponentType } from 'react'
import { editorialDesign } from './editorial'
import { playfulDesign } from './playful'
import type { DesignName } from '../types'

export interface DesignComponents {
  Layout: ComponentType
  Home: ComponentType
  Projects: ComponentType
  NotFound: ComponentType
}

export const designs: Record<DesignName, DesignComponents> = {
  editorial: editorialDesign,
  playful: playfulDesign,
}

export function getDesign(name: DesignName): DesignComponents {
  return designs[name] ?? designs.editorial
}
