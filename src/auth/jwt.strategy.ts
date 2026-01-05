import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') ?? 'secretKey',
    });
  }

  async validate(payload: any) {
    // Payload contains the decoded JWT.
    // Ensure we return what should be injected into the request object (e.g. req.user)
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
