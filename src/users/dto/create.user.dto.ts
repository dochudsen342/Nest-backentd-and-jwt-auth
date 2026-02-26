import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsString, Length } from "class-validator"

export class CreateUserDto {
    @ApiProperty({ example: 'user@mail.ru', description: 'email addres' })
    @IsString({ message: 'Should be a string' })
    @IsEmail({}, { message: 'uncorrected email' })
    readonly email: string
    @ApiProperty({ example: '123', description: 'user password' })
    @IsString({ message: 'Should be a string' })
    @Length(4, 16, { message: 'Не меньше 4 и не больше 16 ' })
    readonly password: string
}