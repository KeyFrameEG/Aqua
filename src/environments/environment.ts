// Production build (`ng build`). Replace the YOUR_* placeholders with the real EmailJS values
// (EmailJS dashboard: Email Services -> Service ID, Email Templates -> Template ID, Account -> Public Key).
// While they are placeholders, the contact form refuses to send and shows its error message.
export const environment = {
  production: true,
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY',
  },
};
