import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video } from './video.schema';
import { CreateVideoInput, UpdateVideoInput } from './video.dto';
import { VideoStatus } from './video.enums';
import { RecipesService } from '../recipes/recipes.service';
import { VideoGeneratorService } from './video-generator.service';

@Injectable()
export class VideosService {
  constructor(
    @InjectModel(Video.name) private videoModel: Model<Video>,
    private readonly recipesService: RecipesService,
    private readonly videoGenerator: VideoGeneratorService,
  ) {}

  async findAll(accountId: string): Promise<Video[]> {
    return this.videoModel.find({ accountId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Video | null> {
    return this.videoModel.findById(id).exec();
  }

  async create(input: CreateVideoInput): Promise<Video> {
    const video = new this.videoModel({
      ...input,
      status: VideoStatus.PENDING,
    });
    return video.save();
  }

  async update(id: string, input: UpdateVideoInput): Promise<Video | null> {
    return this.videoModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.videoModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async generateVideo(id: string): Promise<Video> {
    const video = await this.videoModel.findById(id).exec();
    if (!video) throw new NotFoundException('Video not found');

    await this.videoModel.findByIdAndUpdate(id, {
      status: VideoStatus.PROCESSING,
    });

    try {
      let recipeTitle = video.title;
      let recipeSteps: string[] = [];
      let recipeImageUrl: string | undefined;

      if (video.recipeId) {
        const recipe = await this.recipesService.findOne(video.recipeId);
        if (recipe) {
          recipeTitle = recipe.title;
          recipeSteps = recipe.steps?.map((s) => s.instruction) || recipe.instructions || [];
          recipeImageUrl = recipe.imageUrl;
        }
      }

      const hookText = video.hookText || this.generateHook(recipeTitle);
      const hashtags = video.hashtags || this.generateHashtags(recipeTitle);

      const result = await this.videoGenerator.generate({
        title: recipeTitle,
        steps: recipeSteps,
        imageUrl: recipeImageUrl,
        style: video.style as string,
        hookText,
      });

      const updated = await this.videoModel.findByIdAndUpdate(
        id,
        {
          status: VideoStatus.READY,
          videoUrl: result.videoUrl,
          thumbnailUrl: result.thumbnailUrl,
          voiceoverUrl: result.voiceoverUrl,
          hookText,
          hashtags,
          durationSeconds: result.durationSeconds,
        },
        { new: true },
      );

      return updated!;
    } catch (error) {
      await this.videoModel.findByIdAndUpdate(id, {
        status: VideoStatus.FAILED,
        errorMessage: error instanceof Error ? error.message : 'Generation failed',
      });
      throw error;
    }
  }

  private generateHook(title: string): string {
    const hooks = [
      `The secret to ${title} you've never heard of`,
      `This ${title} changed everything`,
      `Making ${title} from scratch — you need this`,
      `The easiest ${title} you'll ever make`,
      `Stop paying for ${title} — make it at home`,
    ];
    return hooks[Math.floor(Math.random() * hooks.length)];
  }

  private generateHashtags(title: string): string[] {
    const base = ['#recipe', '#cooking', '#foodtiktok', '#foodie', '#homecooking'];
    const titleTags = title.toLowerCase().split(' ').slice(0, 2).map((w) => `#${w.replace(/[^a-z]/g, '')}`);
    return [...new Set([...base, ...titleTags])].slice(0, 8);
  }
}
