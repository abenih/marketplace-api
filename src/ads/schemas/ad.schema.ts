import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Product } from 'src/products/schemas/product.schema'; // <-- Import Product model
import { User } from 'src/users/schemas/user.schema'; // <-- Import User model

export type AdDocument = Ad & Document;

// Define the Status enum for the 'status' field
export enum AdStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    PENDING = 'pending',
}

@Schema({ 
    timestamps: false, // We will use a custom createdDate field as per requirement
    collection: 'ads' 
})
export class Ad {
  
  // 1. Reference to the Product Model (One-to-One)
  @Prop({ 
      type: MongooseSchema.Types.ObjectId, 
      ref: 'Product', // IMPORTANT: This is the name of the Product class
      required: true 
  })
  product: Product;

  // 2. Reference to the User Model (The Ad's Owner)
  @Prop({ 
      type: MongooseSchema.Types.ObjectId, 
      ref: 'User', // IMPORTANT: This is the name of the User class
      required: true 
  })
  owner: User;
  
  // 3. Status field with Mongoose enum validation
  @Prop({ 
      type: String, 
      enum: Object.values(AdStatus), // Use the values from the enum
      default: AdStatus.PENDING,
      required: true 
  })
  status: AdStatus;

  // 4. Custom createdDate field
  @Prop({ type: Date, default: Date.now })
  createdDate: Date;
}

export const AdSchema = SchemaFactory.createForClass(Ad);