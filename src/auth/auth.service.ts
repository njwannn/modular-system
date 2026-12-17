// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(username: string, pass: string) {
    // Simulasi pengecekan database
    if (username === 'admin' && pass === 'password123') {
      const payload = { username, sub: 'user-001', role: 'ADMIN' };
      return {
        access_token: this.jwtService.sign(payload),
      };
    }

    throw new UnauthorizedException('Username atau Password salah');
  }
}