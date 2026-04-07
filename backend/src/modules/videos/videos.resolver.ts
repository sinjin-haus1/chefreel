import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { Video } from './video.schema';
import { CreateVideoInput, UpdateVideoInput } from './video.dto';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private readonly videosService: VideosService) {}

  @Query(() => [Video])
  async videos(@Args('accountId') accountId: string): Promise<Video[]> {
    return this.videosService.findAll(accountId);
  }

  @Query(() => Video, { nullable: true })
  async video(@Args('_id', { type: () => ID }) id: string): Promise<Video | null> {
    return this.videosService.findOne(id);
  }

  @Mutation(() => Video)
  async createVideo(@Args('input') input: CreateVideoInput): Promise<Video> {
    return this.videosService.create(input);
  }

  @Mutation(() => Video, { nullable: true })
  async updateVideo(
    @Args('_id', { type: () => ID }) id: string,
    @Args('input') input: UpdateVideoInput,
  ): Promise<Video | null> {
    return this.videosService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteVideo(@Args('_id', { type: () => ID }) id: string): Promise<boolean> {
    return this.videosService.delete(id);
  }

  @Mutation(() => Video)
  async generateVideo(
    @Args('_id', { type: () => ID }) id: string,
  ): Promise<Video> {
    return this.videosService.generateVideo(id);
  }
}
