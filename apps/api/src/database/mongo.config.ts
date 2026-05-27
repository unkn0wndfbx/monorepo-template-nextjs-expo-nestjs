import { ConfigService } from '@nestjs/config';
import { MongooseModuleOptions } from '@nestjs/mongoose';

export const getMongoConfig = (
  configService: ConfigService,
): MongooseModuleOptions => {
  const uri = configService.getOrThrow<string>('MONGODB_URI');

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  return {
    uri,
    retryWrites: true,
    w: 'majority',
  };
};
