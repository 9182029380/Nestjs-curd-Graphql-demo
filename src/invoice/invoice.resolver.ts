import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { InvoiceService } from './invoice.service';
import { Invoice } from './invoice.entity';
import { CreateInvoiceInput } from './dto/create-invoice.input';

@Resolver(() => Invoice)
export class InvoiceResolver {
  constructor(private service: InvoiceService) {}

  @Mutation(() => Invoice)
  createInvoice(@Args('input') input: CreateInvoiceInput): Promise<Invoice> {
    return this.service.create(input);
  }

  @Query(() => [Invoice])
  getAllInvoices(): Promise<Invoice[]> {
    return this.service.findAll();
  }
}
