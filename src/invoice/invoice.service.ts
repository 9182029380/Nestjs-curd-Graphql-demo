import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Invoice } from './invoice.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInvoiceInput } from './dto/create-invoice.input';

@Injectable()
export class InvoiceService {
  constructor(
    @InjectRepository(Invoice)
    private repo: Repository<Invoice>,

    @Inject('INVOICE_CODE')
    private generateCode: () => string,
  ) {}

  async create(input: CreateInvoiceInput): Promise<Invoice> {
    const invoiceCode = this.generateCode();
    const invoice = this.repo.create({
      ...input,
      invoiceId: invoiceCode,
      invoiceNumber: invoiceCode,
    });

    return this.repo.save(invoice);
  }

  findAll(): Promise<Invoice[]> {
    return this.repo.find();
  }
}
