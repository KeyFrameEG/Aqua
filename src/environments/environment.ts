// Production build (`ng build`). Replace the YOUR_* placeholders with the real EmailJS values
// (EmailJS dashboard: Email Services -> Service ID, Email Templates -> Template ID, Account -> Public Key).
// While they are placeholders, the contact form refuses to send and shows its error message.
export const environment = {
  production: true,
  emailjs: {
    serviceId: 'service_hnbybq7',
    templateId: 'template_2eviumw',
    publicKey: 'wOEFjRyXwrKEnxqh2',
  },
};
