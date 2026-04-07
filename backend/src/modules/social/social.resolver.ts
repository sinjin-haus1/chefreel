import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { SocialService } from './social.service';

@Resolver()
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Mutation(() => String)
  async postVideo(
    @Args('videoUrl') videoUrl: string,
    @Args('caption') caption: string,
    @Args('hashtags', { type: () => [String] }) hashtags: string[],
    @Args('platforms', { type: () => [String] }) platforms: string[],
  ): Promise<string> {
    const results = await this.socialService.postToAll(videoUrl, caption, hashtags, platforms);
    return JSON.stringify(results);
  }
}
