import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user';
import { Repository } from 'typeorm';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const { headers } = request;

    const { authorization } = headers;

    if (!authorization) {
      throw new UnauthorizedException(
        'User is not authorized to perform this action',
      );
    }

    const [token] = (authorization as string).split(' ').reverse();

    console.log('headers', headers, token);

    try {
      this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      const user = this.jwtService.decode(token);

      request.user = user;

      console.log('user', user);
    } catch (error) {
      console.log('error', error);
      throw new UnauthorizedException(
        'User is not authorized to perform this action',
      );
    }

    return true;
  }
}
