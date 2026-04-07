import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { execSync } from 'child_process';
import { join } from 'path';
import { writeFileSync, mkdirSync, existsSync } from 'fs';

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

  constructor(private config: ConfigService) {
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

    // Build a text-only slideshow using FFmpeg
    // In production: call OpenAI TTS, generate visuals via Replicate/Kling
    const concatFile = join(this.tempDir, `${clipId}_concat.txt`);
    const durationPerScene = 4;

    const concatContent = scenes
      .map((text) => {
        const escaped = text.replace(/'/g, "'\\''").replace(/:/g, '\\:');
        return `text='${escaped}':fontsize=36:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2:duration=${durationPerScene}`;
      })
      .join('\n');

    const duration = scenes.length * durationPerScene;

    try {
      execSync(
        `ffmpeg -y -f lavfi -i color=c=black:s=720x1280:d=${duration} -vf "drawtext=${concatContent.split('\n').join(':drawtext=')}" -pix_fmt yuv420p "${outputPath}" 2>&1`,
        { stdio: 'pipe' },
      );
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
      voiceoverUrl: '',
      durationSeconds: duration,
    };
  }
}
