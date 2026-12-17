import {
  ResearcherDocument,
  ResearcherDocumentType,
  QueryFilterResearcherIdentifier,
  Researcher,
  ResearcherDocumentAnalytics,
  DocumentJournal,
  QueryFilterAward,
  QueryFilterPatent,
  ResearcherAward,
  Patent,
  Award,
  Teaching,
  Funding,
  QueryFilterFunding,
  QueryFilterTeaching,
  QueryFilterResearcherStructure,
  QueryFilterBioIa,
  QueryFilterJournal,
  QueryFilterResearcher,
} from '../models/researcher.model'
import {
  PositionCodeLabel,
  QueryFilterStructure,
  QueryFilterStructureDomain,
  ResearcherStructure,
  Structure,
  StructureDomain,
  StructureResearcher,
} from '../models/structure.model'
import { AuthorityOrganization } from '../models/authority_organization.model'
import { PaginationQuery, PaginationResult } from '../interfaces/pagination'
import { OrganizationModel, PeopleGroupIdOrSlug } from '../models'
import { clientAPI, ClientAPIOptions } from './client'

export async function getUserResearchDocument(
  organisationCode: string,
  researchId: Researcher['id'],
  ResearcherdocumentType: ResearcherDocumentType,
  config: ClientAPIOptions = {}
) {
  return await clientAPI<PaginationResult<ResearcherDocument>>(
    `crisalid/organization/${organisationCode}/researcher/${researchId}/${ResearcherdocumentType}/`,
    config
  )
}

export async function getGroupResearchDocument(
  organisationCode: string,
  groupId: PeopleGroupIdOrSlug,
  ResearcherdocumentType: ResearcherDocumentType,
  config: ClientAPIOptions = {}
) {
  return await clientAPI<PaginationResult<ResearcherDocument>>(
    `crisalid/organization/${organisationCode}/people-group/${groupId}/${ResearcherdocumentType}/`,
    config
  )
}

export async function getUserResearchDocumentAnalytics(
  organisationCode: string,
  researchId: Researcher['id'],
  ResearcherdocumentType: ResearcherDocumentType,
  config: ClientAPIOptions = {}
) {
  return await clientAPI<ResearcherDocumentAnalytics>(
    `crisalid/organization/${organisationCode}/researcher/${researchId}/${ResearcherdocumentType}/analytics/`,
    config
  )
}

export async function getGroupResearchDocumentAnalytics(
  organisationCode: string,
  groupId: PeopleGroupIdOrSlug,
  ResearcherdocumentType: ResearcherDocumentType,
  config: ClientAPIOptions = {}
) {
  return await clientAPI<ResearcherDocumentAnalytics>(
    `crisalid/organization/${organisationCode}/people-group/${groupId}/${ResearcherdocumentType}/analytics/`,
    config
  )
}

export async function getResearchDocumentSimilars(
  organisationCode: string,
  documentId: ResearcherDocument['id'],
  config: ClientAPIOptions<PaginationQuery> = {}
) {
  return await clientAPI<PaginationResult<ResearcherDocument>>(
    `crisalid/organization/${organisationCode}/document/${documentId}/similars/`,
    config
  )
}

export async function getResearchDocumentCitations(
  organisationCode: string,
  documentId: ResearcherDocument['id'],
  config: ClientAPIOptions<PaginationQuery> = {}
) {
  return await clientAPI<PaginationResult<DocumentJournal>>(
    `crisalid/organization/${organisationCode}/document/${documentId}/citations/`,
    config
  )
}

type ConfigSearch = ClientAPIOptions<QueryFilterResearcherIdentifier>
type ResearcherSearchResponse = {
  // key is harvester values
  [key: string | number]: Researcher
}
export async function searchResearcher(
  organizationCode: OrganizationModel['code'],
  config: ConfigSearch = {}
) {
  return clientAPI<PaginationResult<ResearcherSearchResponse>>(
    `crisalid/organization/${organizationCode}/researcher/search/`,
    config
  )
}

export const getResearcherAffiliated = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<PaginationResult> = {}
) => {
  return clientAPI<PaginationResult<Researcher>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/affiliated/`,
    config
  )
}

export const getResearcherSimilars = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<PaginationResult> = {}
) => {
  return clientAPI<PaginationResult<Researcher>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/similars/`,
    config
  )
}

export const generateResearcherBioIa = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterBioIa> = {}
) => {
  return clientAPI<string>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/bio-ia/`,
    config
  )
}

export const getResearcherCitations = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<PaginationResult> = {}
) => {
  return clientAPI<PaginationResult<DocumentJournal>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/citations/`,
    config
  )
}

export const getResearcherPatents = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterPatent> = {}
) => {
  return clientAPI<PaginationResult<Patent>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/patents/`,
    config
  )
}

export const getResearcherAwards = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterAward> = {}
) => {
  return clientAPI<PaginationResult<ResearcherAward>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/awards/`,
    config
  )
}

export const getResearcherTeachings = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterTeaching> = {}
) => {
  return clientAPI<PaginationResult<Teaching>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/teachings/`,
    config
  )
}

export const getResearcherFundings = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterFunding> = {}
) => {
  return clientAPI<PaginationResult<Funding>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/fundings/`,
    config
  )
}

export const getResearcherStructures = (
  organizationCode: OrganizationModel['code'],
  researchId: Researcher['id'],
  config: ClientAPIOptions<QueryFilterResearcherStructure> = {}
) => {
  return clientAPI<PaginationResult<ResearcherStructure>>(
    `crisalid/organization/${organizationCode}/researcher/${researchId}/structures/`,
    config
  )
}

// all the HCERES position codes of researchers in structures, with their labels
export const getPositionCodes = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<PositionCodeLabel[]>(
    `crisalid/organization/${organizationCode}/researcher/position-codes/`,
    config
  )
}

// award
export const getAllAward = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterAward> = {}
) => {
  return clientAPI<PaginationResult<Award>>(
    `crisalid/organization/${organizationCode}/award/`,
    config
  )
}

export const getAward = (
  organizationCode: OrganizationModel['code'],
  awardId: Award['id'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<Award>(`crisalid/organization/${organizationCode}/award/${awardId}/`, config)
}

// patent
export const getAllPatent = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterPatent> = {}
) => {
  return clientAPI<PaginationResult<Patent>>(
    `crisalid/organization/${organizationCode}/patent/`,
    config
  )
}

export const getPatent = (
  organizationCode: OrganizationModel['code'],
  patentId: Patent['id'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<Award>(`crisalid/organization/${organizationCode}/patent/${patentId}/`, config)
}

// teaching
export const getAllTeaching = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterTeaching> = {}
) => {
  return clientAPI<PaginationResult<Teaching>>(
    `crisalid/organization/${organizationCode}/teaching/`,
    config
  )
}

export const getTeaching = (
  organizationCode: OrganizationModel['code'],
  teachingId: Teaching['id'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<Award>(
    `crisalid/organization/${organizationCode}/teaching/${teachingId}/`,
    config
  )
}

// funding
export const getAllFunding = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterFunding> = {}
) => {
  return clientAPI<PaginationResult<Funding>>(
    `crisalid/organization/${organizationCode}/funding/`,

    config
  )
}
export const getFunding = (
  organizationCode: OrganizationModel['code'],
  fundingId: Funding['id'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<Award>(`crisalid/organization/${organizationCode}/funding/${fundingId}/`, config)
}

// structures
export const getAllStructures = (
  organizationCode: OrganizationModel['code'],
  config: ClientAPIOptions<QueryFilterStructure> = {}
) => {
  return clientAPI<PaginationResult<Structure>>(
    `crisalid/organization/${organizationCode}/structure/`,
    config
  )
}

export const getStructure = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions = {}
) => {
  return clientAPI<Structure>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/`,
    config
  )
}

export const getStructureChildren = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterStructure> = {}
) => {
  return clientAPI<PaginationResult<Structure>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/childrens/`,
    config
  )
}

export const getStructureSupervisingStructures = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterStructure> = {}
) => {
  return clientAPI<PaginationResult<Structure>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/supervising-structures/`,
    config
  )
}

export const getStructureDomains = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterStructureDomain> = {}
) => {
  return clientAPI<PaginationResult<StructureDomain>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/domains/`,
    config
  )
}

export const getStructureCollaborations = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterStructure> = {}
) => {
  return clientAPI<PaginationResult<AuthorityOrganization>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/collaborations/`,
    config
  )
}

export const getStructureResearchers = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterResearcher> = {}
) => {
  return clientAPI<PaginationResult<StructureResearcher>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/researchers/`,
    config
  )
}

export const getStructureCitations = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterJournal> = {}
) => {
  return clientAPI<PaginationResult<DocumentJournal>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/citations/`,
    config
  )
}

export const getStructureAwards = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterAward> = {}
) => {
  return clientAPI<PaginationResult<ResearcherAward>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/awards/`,
    config
  )
}

export const getStructureTeachings = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterTeaching> = {}
) => {
  return clientAPI<PaginationResult<Teaching>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/teachings/`,
    config
  )
}

export const getStructureFundings = (
  organizationCode: OrganizationModel['code'],
  structureId: Structure['id'],
  config: ClientAPIOptions<QueryFilterFunding> = {}
) => {
  return clientAPI<PaginationResult<Funding>>(
    `crisalid/organization/${organizationCode}/structure/${structureId}/fundings/`,
    config
  )
}
