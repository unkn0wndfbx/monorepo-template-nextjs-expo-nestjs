import { Types } from 'mongoose';

export const toObjectId = (id: string): Types.ObjectId => {
  return new Types.ObjectId(id);
};

export const objectIdToString = (id: Types.ObjectId): string => {
  return id.toString();
};
