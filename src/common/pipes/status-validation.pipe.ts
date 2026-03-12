import { BadRequestException, PipeTransform } from '@nestjs/common';

export class StatusValidationPipe implements PipeTransform {
  readonly allowedStatuses = ['Generted', 'Sent', 'Paid', 'Overdue'];

  transform(value: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (!this.allowedStatuses.includes(value.invoiceStatus)) {
      throw new BadRequestException(`"${value}" is an invalid status`);
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return value;
  }
}
