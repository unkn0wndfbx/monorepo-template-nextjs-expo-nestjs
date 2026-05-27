import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsNotEmpty, Min } from 'class-validator';

@InputType()
export class Pagination {
  @Field(() => Int)
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  limit!: number;

  @Field(() => Int)
  @IsNotEmpty()
  @IsInt()
  @Min(0)
  offset!: number;
}
