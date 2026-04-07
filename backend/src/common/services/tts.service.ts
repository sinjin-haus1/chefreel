import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import fetch from 'node-fetch';

export interface TtsOptions {
  text: string;
  voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  speed?: number;
}

export interface TtsResult {
  audioUrl: string;
  durationSeconds: number;
}

@Injectable()
export class TtsService {
  private readonly outputDir: string;
  private readonly openaiApiKey: string;
  private readonly baseUrl = 'https://api.openai.com/v1';

  constructor(private config: ConfigService) {
    this.outputDir = join(process.cwd(), 'public/audio');
    this.openaiApiKey = this.config.get<string>('OPENAI_API_KEY') || '';
    if (!existsSync(this.outputDir)) {
      mkdirSync(this.outputDir, { recursive: true });
    }
  }

  async generateTts(options: TtsOptions): Promise<TtsResult> {
    const { text, voice = 'nova', speed = 1.0 } = options;
    const clipId = `tts_${Date.now()}`;
    const outputPath = join(this.outputDir, `${clipId}.mp3`);

    if (!this.openaiApiKey) {
      // Return a placeholder when no API key is configured
      return {
        audioUrl: `/audio/${clipId}.mp3`,
        durationSeconds: Math.ceil(text.length / 10),
      };
    }

    try {
      const response = await fetch(`${this.baseUrl}/audio/speech`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'tts-1',
          voice,
          input: text,
          speed,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI TTS API error: ${response.status}`);
      }

      const buffer = await response.buffer();
      writeFileSync(outputPath, buffer);

      // Estimate duration (roughly 150 words per minute at speed 1.0)
      const wordCount = text.split(/\s+/).length;
      const durationSeconds = Math.ceil((wordCount / 150) * 60 / speed);

      return {
        audioUrl: `/audio/${clipId}.mp3`,
        durationSeconds,
      };
    } catch (error) {
      console.error('TTS generation failed:', error);
      throw error;
    }
  }

  async generateSceneNarration(
    scenes: string[],
    voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' = 'nova',
  ): Promise<{ audioUrl: string; durationSeconds: number }[]> {
    const results: { audioUrl: string; durationSeconds: number }[] = [];

    for (const scene of scenes) {
      const result = await this.generateTts({ text: scene, voice });
      results.push(result);
    }

    return results;
  }
}
