import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class RecipeStep {
  @Field()
  stepNumber: number;

  @Field()
  instruction: string;

  @Field({ nullable: true })
  durationSeconds?: number;

  @Field({ nullable: true })
  imageUrl?: string;
}

@ObjectType()
@Schema({ timestamps: true })
export class Recipe extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field({ nullable: true })
  @Prop()
  description?: string;

  @Field(() => [String])
  @Prop({ type: [String], default: [] })
  ingredients: string[];

  @Field(() => [String])
  @Prop({ type: [String], default: [] })
  instructions: string[];

  @Field(() => [RecipeStep], { nullable: true })
  @Prop({ type: [Object], default: [] })
  steps?: RecipeStep[];

  @Field({ nullable: true })
  @Prop()
  cuisine?: string;

  @Field({ nullable: true })
  @Prop()
  category?: string;

  @Field(() => Float, { nullable: true })
  @Prop()
  prepTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @Prop()
  cookTimeMinutes?: number;

  @Field(() => Float, { nullable: true })
  @Prop()
  servings?: number;

  @Field({ nullable: true })
  @Prop()
  difficulty?: string;

  @Field({ nullable: true })
  @Prop()
  imageUrl?: string;

  @Field()
  @Prop({ required: true })
  accountId: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const RecipeSchema = SchemaFactory.createForClass(Recipe);
