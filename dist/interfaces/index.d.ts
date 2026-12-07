export { P as ProviderParams, a as ProviderParamsSchema, R as Right } from '../permissions-CUX6tqOY.js';
import { I as ImageModel } from '../utils--LY-VD8H.js';
export { a as Icon, b as IconTab, M as ModulesQuery, O as Optional, c as Ordering, P as PaginationQuery, d as PaginationResult, S as SimilarityQuery, T as Translated } from '../utils--LY-VD8H.js';
import 'zod';

type CollaborativeUser = {
    name: string;
    color: string;
    pid: number;
    profile_picture: ImageModel;
};

export type { CollaborativeUser };
