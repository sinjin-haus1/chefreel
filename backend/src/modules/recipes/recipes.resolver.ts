import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { RecipesService } from './recipes.service';
import { Recipe } from './recipe.schema';
import { CreateRecipeInput, UpdateRecipeInput } from './recipe.dto';

@Resolver(() => Recipe)
export class RecipesResolver {
  constructor(private readonly recipesService: RecipesService) {}

  @Query(() => [Recipe])
  async recipes(
    @Args('accountId') accountId: string,
  ): Promise<Recipe[]> {
    return this.recipesService.findAll(accountId);
  }

  @Query(() => Recipe, { nullable: true })
  async recipe(
    @Args('_id', { type: () => ID }) id: string,
  ): Promise<Recipe | null> {
    return this.recipesService.findOne(id);
  }

  @Mutation(() => Recipe)
  async createRecipe(
    @Args('input') input: CreateRecipeInput,
  ): Promise<Recipe> {
    return this.recipesService.create(input);
  }

  @Mutation(() => Recipe, { nullable: true })
  async updateRecipe(
    @Args('_id', { type: () => ID }) id: string,
    @Args('input') input: UpdateRecipeInput,
  ): Promise<Recipe | null> {
    return this.recipesService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteRecipe(
    @Args('_id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.recipesService.delete(id);
  }
}
