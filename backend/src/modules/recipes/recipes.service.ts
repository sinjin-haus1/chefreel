import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Recipe } from './recipe.schema';
import { CreateRecipeInput, UpdateRecipeInput } from './recipe.dto';

@Injectable()
export class RecipesService {
  constructor(@InjectModel(Recipe.name) private recipeModel: Model<Recipe>) {}

  async findAll(accountId: string): Promise<Recipe[]> {
    return this.recipeModel.find({ accountId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Recipe | null> {
    return this.recipeModel.findById(id).exec();
  }

  async create(input: CreateRecipeInput): Promise<Recipe> {
    const steps = (input.instructions || []).map((instruction, idx) => ({
      stepNumber: idx + 1,
      instruction,
    }));
    const recipe = new this.recipeModel({ ...input, steps });
    return recipe.save();
  }

  async update(id: string, input: UpdateRecipeInput): Promise<Recipe | null> {
    const update: Record<string, unknown> = { ...input };
    if (input.instructions) {
      update.steps = input.instructions.map((instruction, idx) => ({
        stepNumber: idx + 1,
        instruction,
      }));
    }
    return this.recipeModel.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.recipeModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
