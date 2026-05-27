import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Request } from 'express';

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext): string => {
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

    if (!request.user || !request.user.id) {
      throw new Error('User not authenticated');
    }

    return request.user.id;
  },
);
