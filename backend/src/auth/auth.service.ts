import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new UnauthorizedException('Email already registered');
    }

    const tenant = await this.prisma.tenant.create({
      data: {
        name: dto.companyName,
        domain: dto.companyDomain,
        description: dto.companyDescription || '',
        branding: {
          create: {
            logoUrl: dto.logoUrl || '',
            welcomeText: dto.welcomeText || 'Hola, soy tu asistente inteligente.',
          },
        },
        subscription: {
          create: {
            plan: 'FREE',
            monthlyLimit: 500,
          },
        },
      },
    });

    const password = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password,
        firstName: dto.firstName,
        lastName: dto.lastName,
        role: 'OWNER',
        tenantId: tenant.id,
      },
    });

    const payload = { sub: user.id, email: user.email, tenantId: tenant.id, role: user.role };
    return { accessToken: this.jwtService.sign(payload), tenant, user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role } };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return null;
    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.email, dto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { sub: user.id, email: user.email, tenantId: user.tenantId, role: user.role };
    return { accessToken: this.jwtService.sign(payload), user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role, tenantId: user.tenantId } };
  }
}
