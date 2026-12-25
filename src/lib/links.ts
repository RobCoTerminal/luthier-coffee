import { site } from '~/data/site';

const { address, geo } = site;

export const telUrl = `tel:${site.phone.e164}`;

export const whatsappUrl = (text = '') =>
  `https://wa.me/${site.whatsapp}${text && `?text=${encodeURIComponent(text)}`}`;

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle}/`;

export const mapUrls = {
  google: `https://www.google.com/maps/search/?api=1&query=${geo.lat}%2C${geo.lng}`,
  apple: `https://maps.apple.com/?ll=${geo.lat},${geo.lng}&q=${site.house.name}`,
  yandex: `https://yandex.com.tr/harita/?pt=${geo.lng},${geo.lat}&z=18&l=map`,
};

export const fullAddress = `${address.street}, ${address.neighbourhood}, ${address.postalCode} ${address.district}/${address.city}`;
