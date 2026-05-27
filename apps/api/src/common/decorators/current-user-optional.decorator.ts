import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Request } from 'express';

export const CurrentUserOptional = createParamDecorator(
  (data: unknown, context: ExecutionContext): string | null => {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext<{
      req: Request & {
        user?: {
          id: string;
          email: string;
          username: string;
          iat: number;
        };
      };
    }>().req;

    return request.user?.id ?? null;
  },
);
