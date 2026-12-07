import {
  QueryFilterRecommendationDocument,
  QueryFilterRecommendationGroup,
  QueryFilterRecommendationProject,
  QueryFilterRecommendationUser,
} from '../models/recommendations.model'
import { OrganizationModel, ProjectModel, UserModel } from '../models'
import { clientAPI, ClientAPIOptions } from './client'
import { PaginationResult } from '../interfaces'

export async function getRecommendationsUsers(
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterRecommendationUser> = {}
) {
  return await clientAPI<PaginationResult<UserModel>>(
    `organization/${organizationCode}/recomendations/users/`,
    config
  )
}

export async function getRecommendationsProjects(
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterRecommendationProject> = {}
) {
  return await clientAPI<PaginationResult<ProjectModel>>(
    `organization/${organizationCode}/recomendations/projects/`,
    config
  )
}

export async function getRecommendationsGroups(
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterRecommendationGroup> = {}
) {
  return await clientAPI<PaginationResult<ProjectModel>>(
    `organization/${organizationCode}/recomendations/groups/`,
    config
  )
}

export async function getRecommendationsPublications(
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterRecommendationDocument> = {}
) {
  return await clientAPI<PaginationResult<ProjectModel>>(
    `organization/${organizationCode}/recomendations/publications/`,
    config
  )
}
