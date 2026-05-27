import { Type } from '@nestjs/common';
import { Field, Int, ObjectType } from '@nestjs/graphql';

export interface IPaginatedResponse<T> {
  items: T[];
  total: number;
  totalWithoutDeleted: number;
  filterTotal: number;
  hasMore: boolean;
}

export function PaginatedResponse<T>(classRef: Type<T>): any {
  @ObjectType({ isAbstract: true })
  abstract class PaginatedResponseClass implements IPaginatedResponse<T> {
    @Field(() => [classRef])
    items!: T[];

    @Field(() => Int)
    total!: number;

    @Field(() => Int)
    totalWithoutDeleted!: number;

    @Field(() => Int)
    filterTotal!: number;

    @Field(() => Boolean)
    hasMore!: boolean;
  }

  return PaginatedResponseClass;
}
