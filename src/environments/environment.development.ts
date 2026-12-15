// Development (`ng serve`). While these are YOUR_* placeholders, the contact form runs in mock mode:
// it logs the email params to the console and simulates a successful send. Put real values here to send for real.
export const environment = {
  production: false,
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY',
  },
};
