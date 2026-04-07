import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Video, VideoSchema } from './video.schema';
import { VideosResolver } from './videos.resolver';
import { VideosService } from './videos.service';
import { VideoGeneratorService } from './video-generator.service';
import { RecipesModule } from '../recipes/recipes.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Video.name, schema: VideoSchema }]),
    RecipesModule,
  ],
  providers: [VideosResolver, VideosService, VideoGeneratorService],
  exports: [VideosService],
})
export class VideosModule {}
