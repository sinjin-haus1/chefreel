import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Account extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, unique: true })
  email: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field({ nullable: true })
  @Prop()
  bio?: string;

  @Field({ nullable: true })
  @Prop()
  avatarUrl?: string;

  @Field({ nullable: true })
  @Prop()
  specialty?: string;

  @Field({ nullable: true })
  @Prop()
  instagramHandle?: string;

  @Field({ nullable: true })
  @Prop()
  tiktokHandle?: string;

  @Field({ nullable: true })
  @Prop()
  youtubeChannel?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
