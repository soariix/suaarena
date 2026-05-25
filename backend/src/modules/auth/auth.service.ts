import {
  Injectable, ConflictException, UnauthorizedException, NotFoundException,
  BadRequestException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import * as bcrypt from 'bcryptjs'
import { User } from '../../entities/user.entity'
import { RegisterDto, LoginDto, ForgotPasswordDto, ResetPasswordDto, RefreshTokenDto } from './dto/auth.dto'
import { MailService } from '../mail/mail.service'

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private jwtService: JwtService,
    private config: ConfigService,
    private mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.userRepo.findOne({ where: { email: dto.email } })
    if (exists) throw new ConflictException('Email já cadastrado')

    const hashed = await bcrypt.hash(dto.password, 12)
    const user = this.userRepo.create({ ...dto, password: hashed })
    await this.userRepo.save(user)

    return this.buildTokens(user)
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email }, select: ['id', 'email', 'name', 'role', 'avatar', 'phone', 'cpf', 'password', 'createdAt', 'updatedAt'] })
    if (!user) throw new UnauthorizedException('Credenciais inválidas')

    const match = await bcrypt.compare(dto.password, user.password)
    if (!match) throw new UnauthorizedException('Credenciais inválidas')

    return this.buildTokens(user)
  }

  async refresh(dto: RefreshTokenDto) {
    try {
      const payload = this.jwtService.verify(dto.refreshToken, {
        secret: this.config.get('JWT_REFRESH_SECRET', 'refresh_secret'),
      })
      const user = await this.userRepo.findOne({ where: { id: payload.sub } })
      if (!user) throw new UnauthorizedException()
      return this.buildTokens(user)
    } catch {
      throw new UnauthorizedException('Refresh token inválido')
    }
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } })
    if (!user) return { message: 'Se o email existir, você receberá as instruções.' }

    const token = Math.random().toString(36).slice(2, 10).toUpperCase()
    const expires = new Date(Date.now() + 3600 * 1000) // 1h

    await this.userRepo.update(user.id, {
      resetPasswordToken: token,
      resetPasswordExpires: expires,
    })

    // TODO: send email with token
    console.log(`Reset token for ${user.email}: ${token}`)
    await this.mailService.sendPasswordReset(user.email, user.name, token)
    return { message: 'Se o email existir, você receberá as instruções.' }
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.userRepo.findOne({ where: { resetPasswordToken: dto.token } })
    if (!user || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      throw new BadRequestException('Token inválido ou expirado')
    }

    const hashed = await bcrypt.hash(dto.password, 12)
    await this.userRepo.update(user.id, {
      password: hashed,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    })

    return { message: 'Senha alterada com sucesso' }
  }

  private buildTokens(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role }
    const accessToken = this.jwtService.sign(payload, {
      secret: this.config.get('JWT_SECRET', 'suaarena_secret'),
      expiresIn: this.config.get('JWT_EXPIRES_IN', '7d'),
    })
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET', 'refresh_secret'),
      expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN', '30d'),
    })

    const { password: _pw, ...safeUser } = user as any
    return { user: safeUser, accessToken, refreshToken }
  }
}
