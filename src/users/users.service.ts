import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
    ) {}

    create(createUserDto: CreateUserDto) {
      const newUser = new this.userModel(createUserDto);
      return newUser.save();
    }

    findAll() {
      return this.userModel.find().exec();
    }

    // FIX: Changed 'id' parameter type to string
    findOne(id: string) {
      return this.userModel.findById(id).exec();
    }
    
    // FIX: Changed 'id' parameter type to string
    update(id: string, updateUserDto: UpdateUserDto) {
      return `This action updates a #${id} user`;
    }

    // FIX: Changed 'id' parameter type to string
    remove(id: string) {
      return `This action removes a #${id} user`;
    }
}