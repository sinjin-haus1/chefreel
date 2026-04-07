import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsArray, IsEnum } from 'class-validator';
import { VideoStyle } from './video.enums';

@InputType()
export class CreateVideoInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field(() => VideoStyle)
  @IsEnum(VideoStyle)
  style: VideoStyle;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  recipeId?: string;

  @Field({ nullable: true })
  @IsOptional()
  hookText?: string;

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  hashtags?: string[];

  @Field()
  @IsNotEmpty()
  accountId: string;
}

@InputType()
export class UpdateVideoInput {
  @Field({ nullable: true })
  @IsOptional()
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  hookText?: string;

  @Field({ nullable: true })
  @IsOptional()
  videoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  thumbnailUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  status?: string;

  @Field({ nullable: true })
  @IsOptional()
  errorMessage?: string;
}
