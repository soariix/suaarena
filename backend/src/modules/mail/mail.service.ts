import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import * as nodemailer from 'nodemailer'

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name)
  private transporter: nodemailer.Transporter | null = null

  constructor(private config: ConfigService) {
    const host = this.config.get('MAIL_HOST')
    if (host) {
      this.transporter = nodemailer.createTransport({
        host,
        port: this.config.get<number>('MAIL_PORT', 587),
        secure: this.config.get('MAIL_SECURE', 'false') === 'true',
        auth: {
          user: this.config.get('MAIL_USER'),
          pass: this.config.get('MAIL_PASS'),
        },
      })
      this.logger.log(`Mailer configurado: ${host}`)
    } else {
      this.logger.warn('MAIL_HOST não configurado — e-mails serão logados no console')
    }
  }

  async sendPasswordReset(email: string, name: string, token: string) {
    const appUrl = this.config.get('APP_URL', 'http://localhost:3000')
    const resetUrl = `${appUrl}/reset-password?token=${token}`

    const html = `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
        <div style="background:linear-gradient(135deg,#8B5A3C,#E67E22);padding:32px;text-align:center">
          <h1 style="color:#fff;margin:0;font-size:24px">ArenaPass</h1>
        </div>
        <div style="padding:32px">
          <h2 style="color:#2C3E50;margin-top:0">Redefinição de Senha</h2>
          <p style="color:#555">Olá, <strong>${name}</strong>!</p>
          <p style="color:#555">Recebemos uma solicitação para redefinir a senha da sua conta.</p>
          <p style="color:#555">Use o código abaixo ou clique no botão:</p>
          <div style="background:#F5E6D3;padding:20px;border-radius:8px;text-align:center;margin:24px 0;border:2px dashed #8B5A3C">
            <span style="font-size:28px;font-weight:bold;letter-spacing:6px;color:#8B5A3C">${token}</span>
          </div>
          <a href="${resetUrl}"
             style="display:inline-block;background:#E67E22;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:16px">
            Redefinir Senha
          </a>
          <p style="color:#999;font-size:12px;margin-top:32px">
            Este código expira em 1 hora. Se você não solicitou a redefinição de senha, ignore este e-mail.
          </p>
        </div>
      </div>
    `

    if (!this.transporter) {
      this.logger.warn(`[DEV] Redefinição de senha para ${email} | Token: ${token} | URL: ${resetUrl}`)
      return
    }

    await this.transporter.sendMail({
      from: this.config.get('MAIL_FROM', '"ArenaPass" <noreply@arenapass.app>'),
      to: email,
      subject: 'Redefinição de Senha — ArenaPass',
      html,
    })

    this.logger.log(`E-mail de redefinição enviado para ${email}`)
  }

  async sendTicketTransfer(
    fromName: string,
    toEmail: string,
    toName: string,
    eventTitle: string,
    eventDate: string,
  ) {
    const html = `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden">
        <div style="background:linear-gradient(135deg,#8B5A3C,#E67E22);padding:32px;text-align:center">
          <h1 style="color:#fff;margin:0;font-size:24px">ArenaPass</h1>
        </div>
        <div style="padding:32px">
          <h2 style="color:#2C3E50;margin-top:0">Você recebeu um ingresso!</h2>
          <p style="color:#555">Olá, <strong>${toName}</strong>!</p>
          <p style="color:#555">
            <strong>${fromName}</strong> transferiu um ingresso para você:
          </p>
          <div style="background:#F5E6D3;padding:20px;border-radius:8px;margin:24px 0;border-left:4px solid #E67E22">
            <p style="margin:0;font-weight:bold;color:#2C3E50;font-size:18px">${eventTitle}</p>
            <p style="margin:8px 0 0;color:#8B5A3C">${eventDate}</p>
          </div>
          <p style="color:#555">Acesse sua conta na ArenaPass para ver seu ingresso e QR Code.</p>
          <a href="${this.config.get('APP_URL', 'http://localhost:3000')}/tickets"
             style="display:inline-block;background:#E67E22;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold">
            Ver Meus Ingressos
          </a>
        </div>
      </div>
    `

    if (!this.transporter) {
      this.logger.warn(`[DEV] Transferência de ingresso — De: ${fromName} Para: ${toEmail} | Evento: ${eventTitle}`)
      return
    }

    await this.transporter.sendMail({
      from: this.config.get('MAIL_FROM', '"ArenaPass" <noreply@arenapass.app>'),
      to: toEmail,
      subject: `Você recebeu um ingresso para ${eventTitle} — ArenaPass`,
      html,
    })
  }
}
