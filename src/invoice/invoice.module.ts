import { Module } from '@nestjs/common';
import { InvoiceResolver } from './invoice.resolver';
import { InvoiceService } from './invoice.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Invoice } from './invoice.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Invoice])],
  providers: [
    InvoiceResolver,
    InvoiceService,
    {
      provide: 'INVOICE_CODE',
      useValue: () => `INV-${Date.now()}`,
    },
  ],
})
export class InvoiceModule {}
