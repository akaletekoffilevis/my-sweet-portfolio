import type { ComponentType } from 'react'
import { editorialDesign } from './editorial'
import { playfulDesign } from './playful'
import { minimalDesign } from './minimal'
import { brutalistDesign } from './brutalist'
import { corporateDesign } from './corporate'
import { swissDesign } from './swiss'
import { magazineDesign } from './magazine'
import { terminalDesign } from './terminal'
import { softDesign } from './soft'
import { glassDesign } from './glass'
import { retroDesign } from './retro'
import { earthyDesign } from './earthy'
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
  minimal: minimalDesign,
  brutalist: brutalistDesign,
  corporate: corporateDesign,
  swiss: swissDesign,
  magazine: magazineDesign,
  terminal: terminalDesign,
  soft: softDesign,
  glass: glassDesign,
  retro: retroDesign,
  earthy: earthyDesign,
}

export function getDesign(name: DesignName): DesignComponents {
  return designs[name] ?? designs.editorial
}
