import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: nodemailer.Transporter;
  private readonly from: string;

  constructor(config: ConfigService) {
    const port = Number(config.get('SMTP_PORT') ?? 587);
    this.from = config.get<string>('MAIL_FROM') ?? 'no-reply@example.com';
    this.transporter = nodemailer.createTransport({
      host: config.get<string>('SMTP_HOST'),
      port,
      secure: port === 465, 
      auth: {
        user: config.get<string>('SMTP_USER'),
        pass: config.get<string>('SMTP_PASS'),
      },
    });
  }

 
  async sendWelcomeEmail(to: string, name: string): Promise<boolean> {
    try {
      await this.transporter.sendMail({
        from: this.from,
        to,
        subject: 'Welcome to Task Manager',
        text: `Hi ${name},\n\nYour account has been created. You can now log in and start managing tasks.`,
        html: `<p>Hi ${escapeHtml(name)},</p><p>Your account has been created. You can now log in and start managing tasks.</p>`,
      });
      return true;
    } catch (err) {
      this.logger.error(`Failed to send welcome email: ${(err as Error).message}`);
      return false;
    }
  }
}
