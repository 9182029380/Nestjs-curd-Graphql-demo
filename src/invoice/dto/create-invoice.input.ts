import { Field, Float, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

@InputType()
export class CreateInvoiceInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  invoiceNumber: string;
  @Field()
  invoiceDate: string;
  @Field()
  projectId: number;
  @Field()
  companyId: number;
  @Field(() => Float)
  @IsNumber()
  invoiceAmount: number;
  @Field(() => Float)
  @IsNumber()
  gstAmount: number;
  @Field(() => Float)
  @IsNumber()
  totalAmountWithGst: number;
  @Field()
  invoiceStatus: string;
  @Field()
  dueDate: Date;
}
