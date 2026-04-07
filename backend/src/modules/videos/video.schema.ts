import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { VideoStatus, VideoStyle, VideoPlatform } from './video.enums';

@ObjectType()
@Schema({ timestamps: true })
export class Video extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field(() => VideoStatus)
  @Prop({ required: true, enum: VideoStatus, default: VideoStatus.PENDING })
  status: VideoStatus;

  @Field(() => VideoStyle)
  @Prop({ required: true, enum: VideoStyle })
  style: VideoStyle;

  @Field({ nullable: true })
  @Prop()
  recipeId?: string;

  @Field({ nullable: true })
  @Prop()
  hookText?: string;

  @Field({ nullable: true })
  @Prop()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @Prop()
  videoUrl?: string;

  @Field({ nullable: true })
  @Prop()
  thumbnailUrl?: string;

  @Field(() => Float, { nullable: true })
  @Prop()
  durationSeconds?: number;

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String], default: [] })
  hashtags?: string[];

  @Field(() => [VideoPlatform], { nullable: true })
  @Prop({ type: [String], enum: VideoPlatform, default: [] })
  postedTo?: VideoPlatform[];

  @Field()
  @Prop({ required: true })
  accountId: string;

  @Field({ nullable: true })
  @Prop()
  errorMessage?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const VideoSchema = SchemaFactory.createForClass(Video);
