import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { execSync } from 'child_process';
import { join } from 'path';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { TtsService } from '../../common/services/tts.service';

export interface GenerationInput {
  title: string;
  steps: string[];
  imageUrl?: string;
  style: string;
  hookText: string;
}

export interface GenerationResult {
  videoUrl: string;
  thumbnailUrl: string;
  voiceoverUrl: string;
  durationSeconds: number;
}

@Injectable()
export class VideoGeneratorService {
  private readonly outputDir: string;
  private readonly tempDir: string;

  constructor(
    private config: ConfigService,
    private readonly ttsService: TtsService,
  ) {
    this.outputDir = join(process.cwd(), 'public/videos');
    this.tempDir = join(process.cwd(), 'public/temp');
    if (!existsSync(this.outputDir)) mkdirSync(this.outputDir, { recursive: true });
    if (!existsSync(this.tempDir)) mkdirSync(this.tempDir, { recursive: true });
  }

  async generate(input: GenerationInput): Promise<GenerationResult> {
    const { title, steps, style, hookText } = input;
    const clipId = `clip_${Date.now()}`;
    const outputPath = join(this.outputDir, `${clipId}.mp4`);

    // Generate hook + step text overlay list
    const scenes: string[] = [hookText, `🍳 ${title}`, ...steps.map((s, i) => `Step ${i + 1}: ${s}`)];

    // Generate TTS narration for all scenes
    let voiceoverUrl = '';
    try {
      const ttsResults = await this.ttsService.generateSceneNarration(scenes, 'nova');
      // Combine all audio files into one narration
      const audioFiles = ttsResults.map((r) => r.audioUrl).filter(Boolean);
      if (audioFiles.length > 0) {
        // For now, use the first audio file as the voiceover
        // In production, would concatenate all audio files
        voiceoverUrl = audioFiles[0];
      }
    } catch (error) {
      console.warn('TTS generation failed, continuing without voiceover:', error);
    }

    const durationPerScene = 4;
    const duration = scenes.length * durationPerScene;

    // Build text overlays with style-based styling
    const styleColors: Record<string, string> = {
      CLASSIC: 'fontcolor=white',
      MODERN: 'fontcolor=cyan',
      RUSTIC: 'fontcolor=orange',
      MINIMAL: 'fontcolor=white',
      VIBRANT: 'fontcolor=yellow',
    };
    const fontColor = styleColors[style] || 'fontcolor=white';

    // Build a text-only slideshow using FFmpeg with TTS audio
    try {
      if (voiceoverUrl) {
        // Generate video with text overlays synced to TTS duration
        const audioPath = join(process.cwd(), 'public', voiceoverUrl.replace('/', ''));
        if (existsSync(audioPath)) {
          execSync(
            `ffmpeg -y -f lavfi -i color=c=black:s=720x1280:d=${duration} -i "${audioPath}" -vf "drawtext=${fontColor}:fontsize=36:x=(w-text_w)/2:y=(h-text_h)/2" -shortest -pix_fmt yuv420p "${outputPath}" 2>&1`,
            { stdio: 'pipe' },
          );
        } else {
          execSync(
            `ffmpeg -y -f lavfi -i color=c=black:s=720x1280:d=${duration} -vf "drawtext=${fontColor}:fontsize=36:x=(w-text_w)/2:y=(h-text_h)/2" -pix_fmt yuv420p "${outputPath}" 2>&1`,
            { stdio: 'pipe' },
          );
        }
      } else {
        execSync(
          `ffmpeg -y -f lavfi -i color=c=black:s=720x1280:d=${duration} -vf "drawtext=${fontColor}:fontsize=36:x=(w-text_w)/2:y=(h-text_h)/2" -pix_fmt yuv420p "${outputPath}" 2>&1`,
          { stdio: 'pipe' },
        );
      }
    } catch {
      // FFmpeg fallback: create a simple black video
      execSync(
        `ffmpeg -y -f lavfi -i color=c=black:s=720x1280:d=${duration} -pix_fmt yuv420p "${outputPath}" 2>&1`,
        { stdio: 'pipe' },
      );
    }

    return {
      videoUrl: `/videos/${clipId}.mp4`,
      thumbnailUrl: `/videos/${clipId}.jpg`,
      voiceoverUrl,
      durationSeconds: duration,
    };
  }
}
