import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
@ObjectType()
@Entity()
export class Invoice {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;
  @Field()
  @Column({ unique: true })
  invoiceId: string;
  @Field()
  @Column()
  invoiceNumber: string;
  @Field()
  @Column()
  invoiceDate: string;
  @Field()
  @Column()
  projectId: number;
  @Field()
  @Column()
  companyId: number;
  @Field(() => Float)
  @Column('decimal')
  invoiceAmount: number;
  @Field(() => Float)
  @Column('decimal')
  gstAmount: number;
  @Field(() => Float)
  @Column('decimal')
  totalAmountWithGst: number;
  @Field()
  @Column()
  invoiceStatus: string;
  @Field()
  @Column()
  dueDate: Date;
}
