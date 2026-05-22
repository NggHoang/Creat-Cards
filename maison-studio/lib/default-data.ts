import type { CardData } from './types';

export const DEFAULT_CARD_DATA: CardData = {
  name: "Maison d'Or",
  highlight: "d'Or",
  eyebrow: 'BIỆT THỰ · ULTRA-LUXURY · ĐÀ LẠT',
  tagline: 'Một dinh thự — một di sản — một đời người.',
  reference: '№ 0412 / 2026',
  address1: '12 Trần Phú, Phường 5',
  address2: 'Đà Lạt, Lâm Đồng',
  area: '450',
  plot: '850',
  floors: '3',
  bedrooms: '5',
  price: '38,5',
  priceUnit: 'tỷ',
  pricePerUnit: '82.6 tr / m² đất',
  legalLine1: 'Sổ hồng riêng — chính chủ',
  legalLine2: 'Đất ở lâu dài · sẵn công chứng',
  saleName: 'Mr. Hoàng Trung',
  saleRole: 'Senior Property Advisor',
  salePhone: '0908 123 456',
  saleEmail: 'trung@maison.vn',
  description:
    'Tọa lạc trên triền đồi thông cổ ở độ cao 1.520 m, biệt thự mang phong cách kiến trúc Pháp đương đại với mái dốc đá ardoise, ban công granite và sân vườn 400 m² phủ kín hoa sứ trắng quanh năm. Nội thất hoàn thiện gỗ óc chó Mỹ, marble Carrara và đồng patina handcrafted tại Milan.',
  analysis: [
    { label: 'Vị trí',      text: 'Trung tâm phố cổ · view hồ Xuân Hương', score: 9.6 },
    { label: 'Pháp lý',     text: 'Sổ riêng minh bạch · sang tên nhanh',    score: 10.0 },
    { label: 'Sinh lời',    text: 'Airbnb 14–18 tr/đêm · ROI 6.4%/năm',     score: 8.8 },
    { label: 'Thanh khoản', text: 'Cao — phân khúc > 30 tỷ khan hiếm',      score: 8.2 },
  ],
  brandShort: 'M·I',
  brandName: 'MAISON · IMMOBILIER',
  brandTag: 'Bất động sản di sản · từ 1998',
  imageUrl: '',
};

export function blankCardData(): CardData {
  return JSON.parse(JSON.stringify(DEFAULT_CARD_DATA));
}
