import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDTO } from './dto/login.dto';
import { Repository } from 'typeorm';
import { User } from 'src/entities/user';
import { InjectRepository } from '@nestjs/typeorm';

import { compareSync } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async login(body: LoginDTO) {
    const { email, password } = body;
    const user = await this.usersRepository.findOneBy({ email });

    if (!user) {
      throw new BadRequestException('Invalid email or password');
    }

    const isPasswordMatch = compareSync(password, user.password);

    if (!isPasswordMatch) {
      throw new BadRequestException('Invalid email or password');
    }

    const token = await this.jwtService.signAsync(
      {
        id: user.id,
        email: user.email,
      },
      { secret: process.env.JWT_SECRET },
    );

    return { token };
  }
}
