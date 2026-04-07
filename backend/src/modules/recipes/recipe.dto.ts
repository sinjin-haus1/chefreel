import { InputType, Field, Float } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsArray, IsNumber, Min } from 'class-validator';

@InputType()
export class CreateRecipeInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field({ nullable: true })
  @IsOptional()
  description?: string;

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  ingredients?: string[];

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  instructions?: string[];

  @Field({ nullable: true })
  @IsOptional()
  cuisine?: string;

  @Field({ nullable: true })
  @IsOptional()
  category?: string;

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  @Min(0)
  prepTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  @Min(0)
  cookTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  @Min(1)
  servings?: number;

  @Field({ nullable: true })
  @IsOptional()
  difficulty?: string;

  @Field({ nullable: true })
  @IsOptional()
  imageUrl?: string;

  @Field()
  @IsNotEmpty()
  accountId: string;
}

@InputType()
export class UpdateRecipeInput {
  @Field({ nullable: true })
  @IsOptional()
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  description?: string;

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  ingredients?: string[];

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  instructions?: string[];

  @Field({ nullable: true })
  @IsOptional()
  cuisine?: string;

  @Field({ nullable: true })
  @IsOptional()
  category?: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  prepTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  cookTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  servings?: number;

  @Field({ nullable: true })
  @IsOptional()
  difficulty?: string;

  @Field({ nullable: true })
  @IsOptional()
  imageUrl?: string;
}
