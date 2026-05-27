import { BadRequestException } from '@nestjs/common';
import { Types } from 'mongoose';

export const validateId = (id: string): string => {
  if (!id || id === '') {
    throw new BadRequestException('ID is required and cannot be empty');
  }
  if (!Types.ObjectId.isValid(id)) {
    throw new BadRequestException('Invalid ID format');
  }
  return id;
};

export const validateEmail = (email: string): string => {
  if (!email || email === '') {
    throw new BadRequestException('Email is required and cannot be empty');
  }
  if (!email.includes('@')) {
    throw new BadRequestException('Invalid email format');
  }
  return email;
};

export const validateUsername = (username: string): string => {
  if (!username || username === '') {
    throw new BadRequestException('Username is required and cannot be empty');
  }
  return username;
};
