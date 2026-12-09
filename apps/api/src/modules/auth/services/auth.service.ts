import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(registerDto: RegisterDto) {
    // TODO: Implement user creation in database
    // This is a placeholder
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = {
      id: 'user-id',
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassword,
      roles: ['user'],
    };

    return this.generateTokens(user);
  }

  async login(loginDto: LoginDto) {
    // TODO: Implement user validation from database
    // This is a placeholder
    const user = {
      id: 'user-id',
      email: loginDto.email,
      name: 'User Name',
      roles: ['user'],
    };

    return this.generateTokens(user);
  }

  private generateTokens(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };

    const access_token = this.jwtService.sign(payload, {
      expiresIn: '1h',
    });

    return {
      access_token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        roles: user.roles,
      },
    };
  }
}
