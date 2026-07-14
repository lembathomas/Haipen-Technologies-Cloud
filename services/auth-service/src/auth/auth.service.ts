import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(dto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    // TODO: Implement Prisma Tenant & User creation here
    return { message: 'Registration successful. Please verify your email.' };
  }

  async login(dto: LoginDto) {
    // TODO: Verify credentials against Prisma User here
    // Mock payload for now
    const payload = { sub: 'mock-id', email: dto.email, role: 'TENANT_ADMIN', tenantId: 'mock-tenant' };
    const tokens = await this.getTokens(payload);
    
    return tokens;
  }

  async refreshTokens(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, { secret: process.env.JWT_REFRESH_SECRET || 'refresh-secret' });
      return this.getTokens({ sub: payload.sub, email: payload.email, role: payload.role, tenantId: payload.tenantId });
    } catch (e) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async forgotPassword(email: string) {
    // TODO: Generate token, save to DB, send email
    return { message: 'If email exists, a reset link has been sent.' };
  }

  async resetPassword(token: string, newPassword: string) {
    // TODO: Verify token, hash new password, update DB
    return { message: 'Password has been reset successfully.' };
  }

  private async getTokens(payload: any) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET || 'secret',
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_REFRESH_SECRET || 'refresh-secret',
        expiresIn: '7d',
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }
}
