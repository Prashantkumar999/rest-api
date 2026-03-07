import { IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class RegisterDto {
    @IsNotEmpty()
    @IsString()
    name: string;
    
    @IsString()
    @IsNotEmpty()
    email: string;

    @IsStrongPassword()
    @IsNotEmpty()
    password: string
}