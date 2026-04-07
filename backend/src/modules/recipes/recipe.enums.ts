import { registerEnumType } from '@nestjs/graphql';

export enum RecipeStyle {
  CLASSIC = 'CLASSIC',
  MODERN = 'MODERN',
  RUSTIC = 'RUSTIC',
  MINIMAL = 'MINIMAL',
  VIBRANT = 'VIBRANT',
}

registerEnumType(RecipeStyle, { name: 'RecipeStyle' });
