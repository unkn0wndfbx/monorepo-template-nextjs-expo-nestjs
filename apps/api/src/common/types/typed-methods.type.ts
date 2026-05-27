import { ProjectionType, QueryFilter } from 'mongoose';

export const typedFilter =
  <T>() =>
  (filter: QueryFilter<T>): QueryFilter<T> =>
    filter;

export const typedProjection =
  <T>() =>
  (projection: ProjectionType<T>): ProjectionType<T> =>
    projection;

export const typedUpdate =
  <T>() =>
  <
    U extends {
      $set?: Partial<T>;
      $setOnInsert?: Partial<T>;
      $unset?: Partial<Record<keyof T, '' | 1>>;
      $inc?: Partial<Record<keyof T, number>>;
      $push?: Partial<{
        [K in keyof T]: T[K] extends ReadonlyArray<infer E>
          ? E | { $each: E[] }
          : T[K];
      }>;
      $addToSet?: Partial<Record<keyof T, unknown>>;
      $pull?: Partial<Record<keyof T, unknown>>;
      $pullAll?: Partial<{
        [K in keyof T]: T[K] extends ReadonlyArray<infer E> ? E[] : never;
      }>;
      $currentDate?: Partial<
        Record<keyof T, true | { $type: 'timestamp' | 'date' }>
      >;
    },
  >(
    update: U,
  ) =>
    update;
