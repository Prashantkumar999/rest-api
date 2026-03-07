import { Body, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService) { }
    register(@Body() registerDto: RegisterDto) {
        // check email 
        //check password 
        // hash password 
        //create user 
        //generate jwt token 
        //return response
        return this.userService.checkEmail(registerDto.email)
    }
}
