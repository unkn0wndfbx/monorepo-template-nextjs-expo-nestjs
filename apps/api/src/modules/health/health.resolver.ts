import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class HealthResolver {
  @Query(() => String, { description: 'API liveness check' })
  health(): string {
    return 'ok';
  }
}
