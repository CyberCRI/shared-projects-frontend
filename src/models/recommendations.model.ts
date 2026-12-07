import { QueryFilterProject } from './project-member.model'
import { QueryFilterDocument } from './researcher.model'
import { QueryFilterGroup } from './people-group.model'
import { QueryFilterUser } from './user.model'

export type QueryFilterRecomendation = Partial<{
  count: number
  pool: number
}>

export type SimilarityQuery<T extends object> = T &
  Partial<{
    threshold: number
  }>

export type QueryFilterRecommendationUser = SimilarityQuery<QueryFilterUser>
export type QueryFilterRecommendationProject = SimilarityQuery<QueryFilterProject>
export type QueryFilterRecommendationGroup = SimilarityQuery<QueryFilterGroup>
export type QueryFilterRecommendationDocument = SimilarityQuery<QueryFilterDocument>
