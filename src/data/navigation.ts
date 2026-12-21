import { categories } from './categories';
export interface NavItem { label: string; to: string; kind?: 'products' | 'fabric'; children?: { label: string; to: string }[] }
export const navLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/shop', kind: 'products', children: categories.map((c) => ({ label: c.name, to: `/shop?cat=${c.id}` })) },
  { label: 'Fabric Care', to: '/fabric', kind: 'fabric', children: [{ label: 'Fabric Advantage', to: '/fabric#advantage' }, { label: 'Fabric Range', to: '/fabric#range' }, { label: 'Fabric Washing', to: '/fabric#washing' }] },
  { label: 'Contact Us', to: '/contact' }
];
export const faqs = [
  { q: 'How do I select my size?', a: 'Measure in the morning and match your numbers to the size guide on the product page, or use the Size finder on the home page. If you fall between sizes, contact us before ordering.' },
  { q: 'What compression grade should I choose?', a: 'The right grade depends on your needs and should be confirmed with your doctor or pharmacist. Each product page lists the grades available for that product.' },
  { q: 'How do I wash my garments?', a: 'Hand wash in lukewarm water with mild soap, rinse well, press out water without wringing, and dry flat away from direct heat. See the Fabric Care page for the full guide.' },
  { q: 'How can I check on my order?', a: 'Contact us with your order number through the Contact page and we will update you.' },
  { q: 'What is your return policy?', a: 'Unused items in original packaging can be returned within 7 days of delivery. Opened items cannot be returned for hygiene reasons. (Sample policy \u2013 edit before launch.)' }
];
export const policyPages: Record<string, { title: string; body: string[] }> = {
  shipping: { title: 'Shipping Policy', body: ['Orders are dispatched within 1\u20132 business days.', 'Delivery takes 3\u20137 business days across India.', 'Shipping is free on orders above \u20B9999; otherwise \u20B979 applies.', 'This is sample text \u2013 replace with your real policy.'] },
  returns: { title: 'Return Policy', body: ['Unused items in original sealed packaging can be returned within 7 days of delivery.', 'For hygiene reasons, opened compression garments cannot be returned unless defective.', 'Contact support with your order number to start a return.', 'This is sample text \u2013 replace with your real policy.'] },
  privacy: { title: 'Privacy Policy', body: ['We collect only the details needed to process and deliver your order.', 'We never sell your personal information.', 'This is sample text \u2013 have it reviewed before launch.'] },
  terms: { title: 'Terms & Conditions', body: ['By placing an order you agree to provide accurate details.', 'Product information is for general guidance and is not medical advice. Please consult your doctor for medical needs.', 'This is sample text \u2013 have it reviewed before launch.'] }
};
