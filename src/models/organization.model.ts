import type { OrganizationDirectoryModel } from './organization-directory.model'
import type { ImageModel } from './image.model'
import type { FaqModel } from './faq.model'
import type { LanguageType } from './types'
import type BaseModel from './base.model'

import type { Translated } from '../interfaces/translated'

import { ModulesQuery } from '../interfaces'
import type { TagModel } from './tag.model'
import { SkillModel } from './skill.model'

export interface TermsAndConditions {
  id: number
  organization: OrganizationModel['code']
  // backend added a "displayed_" prefix
  displayed_updated_at: Date | string
  displayed_version: number
  displayed_content: string
}

export interface OrganizationModel extends BaseModel {
  id: number
  background_color: string
  banner_image: ImageModel
  code: string
  contact_email: string
  dashboard_title: string
  dashboard_subtitle: string
  language: LanguageType
  languages: LanguageType[]
  logo_image: ImageModel
  main_org_logo_visibility: boolean
  is_logo_visible_on_parent_dashboard: boolean
  name: string
  website_url: string
  faq: FaqModel
  children: string[]
  enabled_projects_tag_classifications: any[] // TODO: define this type
  enabled_skills_tag_classifications: any[] // TODO: define this type
  terms_and_conditions: TermsAndConditions | null
  description: string
  chat_button_text: string
  auto_translate_content: boolean
  onboarding_enabled: boolean
  chat_url?: string

  modules: {
    projects: number
    groups: number
    announcements: number
    events: number
    news: number
    instructions: number
    structures: number
    users: number
    researchers: number
    files: number
    categories: number
  }

  enable_ia: boolean
}

export type OrganizationModulesKey = keyof OrganizationModel['modules']

export type OrganizationPatchInput = Partial<OrganizationModel> & {
  tags?: number[]
  default_skills_tags?: SkillModel[] | number[]
  default_projects_tags?: TagModel[] | number[]
}

export type OrganizationOutput = BaseModel &
  Required<OrganizationModel> & {
    faq: FaqModel
    organization_directory: OrganizationDirectoryModel
    tags: TagModel[]
    children: string[]
    access_request_enabled?: boolean
    languages?: string[]
    default_skills_tags?: TagModel[]
    default_projects_tags?: TagModel[]
  }

export type TransaltedTermsAndConditions = Translated<TermsAndConditions, 'displayed_content'>

export type TranslatedOrganizationModel = Translated<
  Omit<OrganizationOutput, 'terms_and_conditions'>,
  'name' | 'dashboard_title' | 'dashboard_subtitle' | 'description' | 'chat_button_text'
> & {
  terms_and_conditions: TransaltedTermsAndConditions
}

export type QueryFilterOrganization = Partial<{
  modules: ModulesQuery<OrganizationModulesKey>
  modules_organizations: ModulesQuery<OrganizationModulesKey>
}>
