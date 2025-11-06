import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// Define the type for the User document for use in the rest of the application
export type UserDocument = User & Document;

// ----------------------------------------------------------------------
// 1. SCHEMA DEFINITION
// The @Schema() decorator marks a class as a Mongoose Schema definition.
// ----------------------------------------------------------------------
@Schema({ 
    timestamps: true, // Optional: Adds 'createdAt' and 'updatedAt' fields
    collection: 'users' // Optional: Explicitly name the collection
})
export class User {
  
  // The @Prop decorator is used to define a property in the document.
  // We use object notation to specify Mongoose options (type, required, unique, etc.)

  @Prop({ type: Number, required: true, unique: true, index: true })
  telegramId: number;

  @Prop({ type: String, required: true })
  phoneNumber: string;

  @Prop({ type: String, required: true, unique: true, trim: true })
  username: string;

  @Prop({ type: String, required: true })
  password: string; 
  
  // Note: For production, the password would be hashed and stored, 
  // and the password field would be set to 'select: false' for security.
}

// ----------------------------------------------------------------------
// 2. SCHEMA FACTORY
// This is required by NestJS Mongoose to create the Mongoose Schema object.
// ----------------------------------------------------------------------
export const UserSchema = SchemaFactory.createForClass(User);