const phone = process.env.CONTACT_PHONE?.replace(/\D/g, '') || '05308734770';
const number = phone.replace(/^(0090|90|0)(?=\d{10}$)/, '');
const international = number.length === 10 ? '90' + number : number;

export const phoneLabel = number.length === 10
  ? '0' + number.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4')
  : '+' + international;
export const callLink = 'tel:+' + international;
export const mapLink = 'https://yandex.com.tr/maps/-/CXhVqW6D';
export const address = 'Mareşal Çakmak Mahallesi, Coşkulu Sokak No. 10B, Güngören / İstanbul';

export function messageLink(message: string) {
  return 'https://wa.me/' + international + '?text=' + encodeURIComponent(message);
}
