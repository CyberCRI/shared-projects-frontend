import { Identifier, ResearcherIdentifierType } from './identifiers.model'
import { ModulesQuery, Ordering, SearchQuery } from '../interfaces/query'
import { ResearcherStructure, Structure } from './structure.model'
import { TranslatedUserModel, UserModel } from './user.model'
import { PaginationQuery } from '../interfaces/pagination'
import { Translated } from '../interfaces/translated'
import { TagModel, TranslatedTag } from './tag.model'
import { ProjectModel } from './project.model'
import BaseModel from './base.model'

// meta front DocumentTypeCentralized backend
export type ResearcherDocumentType = 'publications' | 'conferences'

export type Relators =
  | 'abr'
  | 'acp'
  | 'act'
  | 'adi'
  | 'adp'
  | 'aft'
  | 'anc'
  | 'anl'
  | 'anm'
  | 'ann'
  | 'ant'
  | 'ape'
  | 'apl'
  | 'app'
  | 'aqt'
  | 'arc'
  | 'ard'
  | 'arr'
  | 'art'
  | 'asg'
  | 'asn'
  | 'ato'
  | 'att'
  | 'auc'
  | 'aud'
  | 'aue'
  | 'aui'
  | 'aup'
  | 'aus'
  | 'aut'
  | 'bdd'
  | 'bjd'
  | 'bka'
  | 'bkd'
  | 'bkp'
  | 'blw'
  | 'bnd'
  | 'bpd'
  | 'brd'
  | 'brl'
  | 'bsl'
  | 'cad'
  | 'cas'
  | 'ccp'
  | 'chr'
  | 'cli'
  | 'cll'
  | 'clr'
  | 'clt'
  | 'cmm'
  | 'cmp'
  | 'cmt'
  | 'cnd'
  | 'cng'
  | 'cns'
  | 'coe'
  | 'col'
  | 'com'
  | 'con'
  | 'cop'
  | 'cor'
  | 'cos'
  | 'cot'
  | 'cou'
  | 'cov'
  | 'cpc'
  | 'cpe'
  | 'cph'
  | 'cpl'
  | 'cpt'
  | 'cre'
  | 'crp'
  | 'crr'
  | 'crt'
  | 'csl'
  | 'csp'
  | 'cst'
  | 'ctb'
  | 'cte'
  | 'ctg'
  | 'ctr'
  | 'cts'
  | 'ctt'
  | 'cur'
  | 'cwt'
  | 'dbd'
  | 'dbp'
  | 'dfd'
  | 'dfe'
  | 'dft'
  | 'dgc'
  | 'dgg'
  | 'dgs'
  | 'dis'
  | 'djo'
  | 'dln'
  | 'dnc'
  | 'dnr'
  | 'dpc'
  | 'dpt'
  | 'drm'
  | 'drt'
  | 'dsr'
  | 'dst'
  | 'dtc'
  | 'dte'
  | 'dtm'
  | 'dto'
  | 'dub'
  | 'edc'
  | 'edd'
  | 'edm'
  | 'edt'
  | 'egr'
  | 'elg'
  | 'elt'
  | 'eng'
  | 'enj'
  | 'etr'
  | 'evp'
  | 'exp'
  | 'fac'
  | 'fds'
  | 'fld'
  | 'flm'
  | 'fmd'
  | 'fmk'
  | 'fmo'
  | 'fmp'
  | 'fnd'
  | 'fon'
  | 'fpy'
  | 'frg'
  | 'gdv'
  | 'gis'
  | 'his'
  | 'hnr'
  | 'hst'
  | 'ill'
  | 'ilu'
  | 'ink'
  | 'ins'
  | 'inv'
  | 'isb'
  | 'itr'
  | 'ive'
  | 'ivr'
  | 'jud'
  | 'jug'
  | 'lbr'
  | 'lbt'
  | 'ldr'
  | 'led'
  | 'lee'
  | 'lel'
  | 'len'
  | 'let'
  | 'lgd'
  | 'lie'
  | 'lil'
  | 'lit'
  | 'lsa'
  | 'lse'
  | 'lso'
  | 'ltg'
  | 'ltr'
  | 'lyr'
  | 'mcp'
  | 'mdc'
  | 'med'
  | 'mfp'
  | 'mfr'
  | 'mka'
  | 'mod'
  | 'mon'
  | 'mrb'
  | 'mrk'
  | 'msd'
  | 'mte'
  | 'mtk'
  | 'mup'
  | 'mus'
  | 'mxe'
  | 'nan'
  | 'nrt'
  | 'onp'
  | 'opn'
  | 'org'
  | 'orm'
  | 'osp'
  | 'oth'
  | 'own'
  | 'pad'
  | 'pan'
  | 'pat'
  | 'pbd'
  | 'pbl'
  | 'pdr'
  | 'pfr'
  | 'pht'
  | 'plt'
  | 'pma'
  | 'pmn'
  | 'pnc'
  | 'pop'
  | 'ppm'
  | 'ppt'
  | 'pra'
  | 'prc'
  | 'prd'
  | 'pre'
  | 'prf'
  | 'prg'
  | 'prm'
  | 'prn'
  | 'pro'
  | 'prp'
  | 'prs'
  | 'prt'
  | 'prv'
  | 'pta'
  | 'pte'
  | 'ptf'
  | 'pth'
  | 'ptt'
  | 'pup'
  | 'rap'
  | 'rbr'
  | 'rcd'
  | 'rce'
  | 'rcp'
  | 'rdd'
  | 'red'
  | 'ren'
  | 'res'
  | 'rev'
  | 'rpc'
  | 'rps'
  | 'rpt'
  | 'rpy'
  | 'rse'
  | 'rsg'
  | 'rsp'
  | 'rsr'
  | 'rst'
  | 'rth'
  | 'rtm'
  | 'rxa'
  | 'sad'
  | 'sce'
  | 'scl'
  | 'scr'
  | 'sde'
  | 'sds'
  | 'sec'
  | 'sfx'
  | 'sgd'
  | 'sgn'
  | 'sht'
  | 'sll'
  | 'sng'
  | 'spk'
  | 'spn'
  | 'spy'
  | 'srv'
  | 'std'
  | 'stg'
  | 'stl'
  | 'stm'
  | 'stn'
  | 'str'
  | 'swd'
  | 'tad'
  | 'tau'
  | 'tcd'
  | 'tch'
  | 'ths'
  | 'tld'
  | 'tlg'
  | 'tlh'
  | 'tlp'
  | 'trc'
  | 'trl'
  | 'tyd'
  | 'tyg'
  | 'uvp'
  | 'vac'
  | 'vdg'
  | 'vfx'
  | 'voc'
  | 'wac'
  | 'wal'
  | 'wam'
  | 'wat'
  | 'waw'
  | 'wdc'
  | 'wde'
  | 'wfs'
  | 'wft'
  | 'wfw'
  | 'win'
  | 'wit'
  | 'wpr'
  | 'wst'
  | 'wts'

export type DocumentCrisalidType =
  | 'Document'
  | 'ScholarlyPublication'
  | 'Article'
  | 'JournalArticle'
  | 'ConferenceArticle'
  | 'ConferenceAbstract'
  | 'Preface'
  | 'Comment'
  | 'BookChapter'
  | 'Book'
  | 'Monograph'
  | 'Proceedings'
  | 'BookOfChapters'
  | 'Presentation'
  | 'UNKNOWN'

export type AbstractDomain<Domain = TagModel> = {
  id: number
  level: number
  domain: Domain
}

export type TranslatedAbstractDomain<Domain = TranslatedTag> = {
  id: number
  level: number
  domain: Domain
}

export type ResearcherDomain = AbstractDomain
export type TranslatedResearcherDomain = TranslatedAbstractDomain

export type Researcher = {
  id: number
  user: null | UserModel
  display_name: string
  identifiers: Identifier<ResearcherIdentifierType>[]
  bio: string | null
  short_bio: string | null

  domains: ResearcherDomain[]

  h_index: number | null
  i10_index: number | null

  modules: {
    publications: number
    conferences: number
    similars: number
    affiliated: number
    citations: number
    domains: number
    patents: number
    awards: number
    teachings: number
    fundings: number
    structures: number
  }
}
export type ResearcherModulesKeys = keyof Researcher['modules']

export type TranslatedResearcher = Translated<
  Omit<Researcher, 'domains' | 'user'>,
  'bio' | 'short_bio'
> & {
  domains: TranslatedResearcherDomain[]
  user: null | TranslatedUserModel
}

export type DocumentDomain = AbstractDomain
export type TranslatedDocumentDomain = TranslatedAbstractDomain

export type ResearcherDocument = {
  id: number
  title: string
  description: string
  document_type: null | string
  contributors: Researcher[]
  identifiers: Identifier<ResearcherIdentifierType>[]
  publication_date: string | null | Date
  domains: DocumentDomain[]

  modules: {
    similars: number
    journals: number
  }
}
export type DocumentModulesKeys = keyof ResearcherDocument['modules']

export type TranslatedResearcherDocument = Translated<
  Omit<ResearcherDocument, 'domains'>,
  'title' | 'description'
> & {
  domains: TranslatedDocumentDomain[]
}

// journal

export interface Journal extends BaseModel {
  id?: number
  uid?: string
  title: string
  acronym: string[]
}

export interface DocumentJournal extends BaseModel {
  id?: number

  journal: Journal
  document: ResearcherDocument

  pages?: string
  volume?: string
  issue?: string
}

export interface Patent extends BaseModel {
  id?: number
  name: string
  description: string
  date: string | null
  link: string | null
  researchers: Researcher[]
}

export type TranslatedPatent = Translated<Omit<Patent, 'researchers'>, 'name' | 'description'> & {
  researchers: TranslatedResearcher[]
}

export type Award = {
  id: number
  name: string
  description: string
  researchers?: Researcher[]
  contributors?: ResearcherAward[]
}

export type TranslatedAward = Translated<
  Omit<Award, 'researchers' | 'contributors'>,
  'name' | 'description'
> & {
  researchers?: TranslatedResearcher[]
  contributors?: TranslatedResearcherAward[]
}

export interface ResearcherAward extends BaseModel {
  id?: number
  award?: Award
  researcher?: Researcher
  date: string | null
  description: string
  link: string | null
}
export type TranslatedResearcherAward = Translated<
  Omit<ResearcherAward, 'award' | 'researcher'>,
  'description'
> & {
  award: TranslatedAward
  researcher: TranslatedResearcher
}

// TODO: journal is not translated field
export type TranslatedJournal = Journal

export type TranslatedDocumentJournal = Omit<DocumentJournal, 'document' | 'journal'> & {
  journal: TranslatedJournal
  document: TranslatedResearcherDocument
}

export type ResearcherDocumentAnalytics = {
  document_types: { [key in DocumentCrisalidType]?: number }
  years: Array<{
    year: number
    total: number
  }>
  roles: { [key in Relators]?: number }
}

// fundings/teachings

export type Currency = 'EUR' | 'USD'

export interface Funding extends BaseModel {
  id: number
  name: string
  description: string
  prices: number | null
  currency: Currency
  start_date: string
  end_date: string
  project_id?: number
  researchers?: Researcher[]
}
export type TranslatedFunding = Translated<Omit<Funding, 'researchers'>, 'name' | 'description'> & {
  researchers?: TranslatedResearcher[]
}

export type TeachingDomain = AbstractDomain
export type TranslatedTeachingDomain = TranslatedAbstractDomain

export interface Teaching extends BaseModel {
  id: number
  name: string
  description: string
  spec: string
  level: string
  link: string
  domains: TeachingDomain[]
  researcher?: Researcher
}
export type TranslatedTeaching = Translated<
  Omit<Teaching, 'researcher' | 'domains'>,
  'name' | 'description' | 'spec'
> & {
  domains: TranslatedTeachingDomain[]
  researcher?: TranslatedResearcher
}

// queryfilters

export type QueryFilterResearcherIdentifier = Partial<
  {
    harvester: ResearcherIdentifierType
    values: string // TODO: change to string[] (need to update backend)
  } & PaginationQuery
>

export type QueryFilterDocument = Partial<{
  year: number
  document_type: DocumentCrisalidType | ''
  roles: Relators
  modules: ModulesQuery<DocumentModulesKeys>
  modules_documents: ModulesQuery<DocumentModulesKeys>
  ordering: Ordering<'publication_date'>
  serializer: 'light'
  search_fields: SearchQuery<'title' | 'description'>
  search: string
}>

export type QueryFilterAward = Partial<
  {
    name: string
    description: string
    date_after: Date | string
    date_before: Date | string
    ordering: Ordering<'date'>
    serializers: 'light'
  } & PaginationQuery
>

export type QueryFilterPatent = Partial<
  {
    name: string
    description: string
    date_after: Date | string
    date_before: Date | string
    ordering: Ordering<'date'>
    serializers: 'light'
  } & PaginationQuery
>

export type QueryFilterFunding = Partial<
  {
    name: string
    description: string
    currency: Currency
    min_price: number
    max_price: number

    start_date: string
    start_date_after: string
    start_date_before: string
    end_date: string
    end_date_after: string
    end_date_before: string
    project: ProjectModel['id']
    researcher: Researcher['id']

    ordering: Ordering<'price'>
    serializers: 'light'
  } & PaginationQuery
>

export type QueryFilterTeaching = Partial<
  {
    name: string
    description: string
    spec: string
    level: string
    researcher: Researcher['id']

    domain: ResearcherDomain['id']
    min_domain_level: number
    max_domain_level: number
    serializers: 'light'
  } & PaginationQuery
>

export type QueryFilterResearcherStructure = Partial<
  {
    structure: ResearcherStructure['structure']['id']
    relation_type: ResearcherStructure['relation_type'][]
    position_code: ResearcherStructure['position_code'][]
  } & PaginationQuery
>

export type QueryFilterBioIa = Partial<{
  short: boolean
}>

export type QueryFilterResearcher = Partial<
  {
    given_name: string
    family_name: string

    h_index: number
    h_index_min: number
    h_index_max: number
    i10_index: number
    i10_index_min: number
    i10_index_max: number

    structure: Structure['id']

    modules: ModulesQuery<ResearcherModulesKeys>
    modules_researchers: ModulesQuery<ResearcherModulesKeys>
  } & PaginationQuery
>

export type QueryFilterJournal = Partial<
  {
    title: string
    acronym: string
  } & PaginationQuery
>
