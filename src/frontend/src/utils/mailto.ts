interface MailtoOrderParams {
  productName: string;
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  quantity?: number;
}

interface MailtoContactParams {
  name: string;
  email: string;
  message: string;
}

const OWNER_EMAIL = 'gtmaster114@gmail.com';

export function createOrderMailto(params: MailtoOrderParams): string {
  const subject = encodeURIComponent(`Order Inquiry: ${params.productName}`);
  
  const bodyLines = [
    'Hello,',
    '',
    `I would like to order: ${params.productName}`,
    '',
    'Order Details:',
    params.name ? `Name: ${params.name}` : 'Name: [Please fill]',
    params.phone ? `Phone: ${params.phone}` : 'Phone: [Please fill]',
    params.email ? `Email: ${params.email}` : 'Email: [Please fill]',
    params.address ? `Address: ${params.address}` : 'Address: [Please fill]',
    params.quantity ? `Quantity: ${params.quantity}` : 'Quantity: [Please fill]',
    '',
    'Thank you!',
  ];
  
  const body = encodeURIComponent(bodyLines.join('\n'));
  
  return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
}

export function createContactMailto(params: MailtoContactParams): string {
  const subject = encodeURIComponent('Contact Form Submission');
  
  const bodyLines = [
    'Contact Form Message:',
    '',
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    '',
    'Message:',
    params.message,
  ];
  
  const body = encodeURIComponent(bodyLines.join('\n'));
  
  return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
}
