import {
  QueryFilterRecomendation,
  QueryFilterRecommendationDocument,
  QueryFilterRecommendationGroup,
  QueryFilterRecommendationProject,
  QueryFilterRecommendationUser,
} from '../models/recommendations.model'
import { OrganizationModel, ProjectModel, UserModel } from '../models'
import { PaginationQuery, PaginationResult } from '../interfaces'
import { clientAPI, ClientAPIOptions } from './client'

type Config = ClientAPIOptions<QueryFilterRecomendation>
type ConfigPagination = ClientAPIOptions<PaginationQuery>

// projects
export async function getProjectsRecommendationsForUser(
  organizationCode: OrganizationModel['code'],
  config: ConfigPagination = {}
) {
  return await clientAPI<PaginationResult<ProjectModel>>(
    `organization/${organizationCode}/recommended-project/user/`,
    config
  )
}

export async function getRandomProjectsRecommendationsForUser(
  organizationCode: OrganizationModel['code'],
  config: Config = {}
) {
  return await clientAPI<ProjectModel[]>(
    `organization/${organizationCode}/recommended-project/user/random/`,
    config
  )
}

// users
export async function getUsersRecommendationsForUser(
  organizationCode: OrganizationModel['code'],
  config: ConfigPagination = {}
) {
  return await clientAPI<PaginationResult<UserModel>>(
    `organization/${organizationCode}/recommended-user/user/`,
    config
  )
}

export async function getRandomUsersRecommendationsForUser(
  organizationCode: OrganizationModel['code'],
  config: Config = {}
) {
  return await clientAPI<UserModel[]>(
    `organization/${organizationCode}/recommended-user/user/random/`,
    config
  )
}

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
