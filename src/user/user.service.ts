import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    checkEmail(email: string) {
        return email
    }

}
