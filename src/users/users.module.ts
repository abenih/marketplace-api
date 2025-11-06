import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'; // <-- Import MongooseModule
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './schemas/user.schema'; // <-- Import the Schema

@Module({
  imports: [
    // Register the Mongoose schema for the UsersModule (forFeature)
    MongooseModule.forFeature([
      { 
        name: User.name, // Use the class name as the token
        schema: UserSchema // Pass the generated Mongoose schema
      },
    ]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
   exports: [MongooseModule], 
})
export class UsersModule {}