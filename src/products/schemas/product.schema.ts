import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ 
    timestamps: true, // Adds createdAt and updatedAt
    collection: 'products'
})
export class Product {
  
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true })
  description: string;

  @Prop({ type: String, required: true, trim: true })
  category: string; // e.g., 'electronics', 'clothing', 'books'

  // Price stored as a number, allowing for two decimal places (float is fine for Mongoose)
  @Prop({ type: Number, required: true, min: 0 }) 
  price: number;

  @Prop({ type: String, required: true })
  imageUrl: string;

  @Prop({ type: Number, required: true, default: 0, min: 0 })
  stockQuantity: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);