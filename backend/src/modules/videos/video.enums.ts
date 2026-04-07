import { registerEnumType } from '@nestjs/graphql';

export enum VideoStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  FAILED = 'FAILED',
}

export enum VideoStyle {
  CLASSIC = 'CLASSIC',
  MODERN = 'MODERN',
  RUSTIC = 'RUSTIC',
  MINIMAL = 'MINIMAL',
  VIBRANT = 'VIBRANT',
}

export enum VideoPlatform {
  TIKTOK = 'TIKTOK',
  INSTAGRAM = 'INSTAGRAM',
  YOUTUBE = 'YOUTUBE',
}

registerEnumType(VideoStatus, { name: 'VideoStatus' });
registerEnumType(VideoStyle, { name: 'VideoStyle' });
registerEnumType(VideoPlatform, { name: 'VideoPlatform' });
