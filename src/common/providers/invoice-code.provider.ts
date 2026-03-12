export const InvoiceCodeProvider = {
  provide: 'INVOICE_CODE',
  useValue: () => {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `INV-${new Date().getFullYear()}-${random}`;
  },
};
