import { IsEmail, IsString, MinLength, IsOptional, IsIn } from 'class-validator'
import { UserRole } from '../../../entities/user.entity'

export class RegisterDto {
  @IsString()
  name: string

  @IsEmail()
  email: string

  @IsString()
  @MinLength(6)
  password: string

  @IsOptional()
  @IsString()
  phone?: string

  @IsOptional()
  @IsString()
  cpf?: string

  @IsOptional()
  @IsIn([UserRole.USER, UserRole.ORGANIZER])
  role?: UserRole
}

export class LoginDto {
  @IsEmail()
  email: string

  @IsString()
  @MinLength(6)
  password: string
}

export class ForgotPasswordDto {
  @IsEmail()
  email: string
}

export class ResetPasswordDto {
  @IsString()
  token: string

  @IsString()
  @MinLength(6)
  password: string
}

export class RefreshTokenDto {
  @IsString()
  refreshToken: string
}
