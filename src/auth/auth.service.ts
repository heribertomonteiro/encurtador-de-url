
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private userService: UserService, private jwtService: JwtService) {}

    async signIn(email: string, pass: string,): Promise<{ access_token: string }> {
        const user = await this.userService.findOne(email);
        
        if (!user) {
            throw new UnauthorizedException();
        }

        const passwordMatches = await bcrypt.compare(pass, user.password);
        
        if (!passwordMatches) {
            throw new UnauthorizedException();
        }

        const payload = { sub: user.id, email: user.email };
        return {
            access_token: await this.jwtService.signAsync(payload),
        };
    }

    async register(user: CreateUserDto) {
        const userExists = await this.userService.findOne(user.email);
        
        if (userExists) {
            throw new ConflictException('User already exists');
        }

        return this.userService.create(user);
    }
}
