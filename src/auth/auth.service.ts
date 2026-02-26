import { HttpCode, HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import bcrypt from 'node_modules/bcryptjs';
import { CreateUserDto } from 'src/users/dto/create.user.dto';
import { User } from 'src/users/users.model';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {

    constructor(private userSevice: UsersService, private jwtService: JwtService) { }

    async login(userDto: CreateUserDto) {
        const user = await this.validateUser(userDto)

        if (user) return this.generateToken(user)
    }


    async registration(userDto: CreateUserDto) {
        const candidate = await this.userSevice.getUserByEmail(userDto.email)
        if (candidate) {
            new HttpException('Пользователь с таким email уже существует', HttpStatus.BAD_REQUEST)
        }

        const hashPassword = await bcrypt.hash(userDto.password, 5)
        const user = await this.userSevice.createUser({ ...userDto, password: hashPassword })

        return this.generateToken(user)
    }

    private async generateToken(user: User) {
        const payload = { email: user.email, id: user.id, roles: user.roles }

        return {
            token: this.jwtService.sign(payload)
        }
    }

    private async validateUser(userDto: CreateUserDto) {
        const user = await this.userSevice.getUserByEmail(userDto.email)
        if (!user?.password) {
            throw new UnauthorizedException({ message: 'Пароль не существует в БД' })
        }
        const passwordsEquals = await bcrypt.compare(userDto.password, user!.password)
        if (user && passwordsEquals) {
            return user
        }

    }
}


