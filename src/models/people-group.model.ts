import type { BaseLocationModel, BaseTranslatedLocationModel } from './location.model'
import { Structure, TranslatedStructure } from './structure.model'
import type { OrganizationModel } from './organization.model'
import type { Translated } from '../interfaces/translated'
import type { TagModel, TranslatedTag } from './tag.model'
import type { ImageModel } from './image.model'
import { ModulesQuery } from '../interfaces'
import type { GroupDataRole } from './types'

export type SubGroup = {
  id: number
  name: string
}

// TODO remove once merged with group PR
export interface PeopleGroupModel {
  id: number
  slug: string
  name: string
  description: string
  short_description: string
  email: string
  type: string
  role?: GroupDataRole
  header_image: ImageModel
  publication_status: string
  organization: OrganizationModel
  children: PeopleGroupModel[]
  hierarchy: any
  sdgs: number[]
  tags: TagModel[]
  locations: BaseLocationModel[]
  structure?: Structure | null
  modules: {
    members: number
    featured_projects: number
    publications: number
    conferences: number
    similars: number
    subgroups: number
    gallery: number
    locations: number
    news: number
    event: number
  }
  similarity?: number
}

export type PeopleGroupIdOrSlug = PeopleGroupModel['id'] | PeopleGroupModel['slug']

export type PeopleGroupModulesKeys = keyof PeopleGroupModel['modules']

export type TranslatedPeopleGroupModel = Omit<
  Translated<PeopleGroupModel, 'name' | 'description' | 'short_description'>,
  'locations' | 'structure' | 'tags'
> & {
  locations: BaseTranslatedLocationModel[]
  structure?: TranslatedStructure | null
  tags: TranslatedTag[]
}

export type GeneralLocationPeopleGroup = BaseTranslatedLocationModel & {
  people_group: TranslatedPeopleGroupModel
}

export type QueryFilterGroup = Partial<{
  is_root: boolean
  managed_groups: boolean
  modules: ModulesQuery<PeopleGroupModulesKeys>
  modules_groups: ModulesQuery<PeopleGroupModulesKeys>
  serializer: 'light' | 'superlight'
  search: string
}>

export type QueryFilterGroupHierarchy = QueryFilterGroup &
  Partial<{
    depth: number
    parent: PeopleGroupIdOrSlug
  }>
