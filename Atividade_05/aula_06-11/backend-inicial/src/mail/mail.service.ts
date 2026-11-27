import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async tarefaCriada(para: string, titulo: string): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY?.trim();

    if (!apiKey || /coloque|placeholder|exemplo|substitua/i.test(apiKey)) {
      this.logger.warn(
        'RESEND_API_KEY não configurada; e-mail de tarefa não enviado.',
      );
      return;
    }

    const from = process.env.MAIL_FROM?.trim();
    if (!from) {
      throw new Error('Configure MAIL_FROM no arquivo .env.');
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: para,
      subject: 'Nova tarefa criada',
      html: `<p>Sua tarefa <b>${escaparHtml(titulo)}</b> foi criada.</p>`,
    });

    if (error) {
      throw new Error(error.message);
    }
  }
}

function escaparHtml(valor: string): string {
  return valor
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}