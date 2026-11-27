import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
  private readonly supabase: SupabaseClient;
  private readonly bucket: string;

  constructor() {
    const url = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_KEY;
    const bucket = process.env.SUPABASE_BUCKET;

    if (!url || !serviceKey || !bucket) {
      throw new Error('Configure SUPABASE_URL, SUPABASE_SERVICE_KEY e SUPABASE_BUCKET no .env');
    }

    this.supabase = createClient(url, serviceKey);
    this.bucket = bucket;
  }

  async enviar(arquivo: Express.Multer.File): Promise<string> {
    const caminho = `tarefas/${randomUUID()}-${arquivo.originalname}`;

    const { error } = await this.supabase.storage
      .from(this.bucket)
      .upload(caminho, arquivo.buffer, { contentType: arquivo.mimetype });

    if (error) {
      throw new InternalServerErrorException(error.message);
    }

    const { data } = this.supabase.storage
      .from(this.bucket)
      .getPublicUrl(caminho);

    return data.publicUrl;
  }
}