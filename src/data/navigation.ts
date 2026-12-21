export const navLinks = [
  { label: 'Home', to: '/' }, { label: 'Shop', to: '/shop', mega: true },
  { label: 'Compression Stockings', to: '/shop?cat=knee-high' }, { label: 'Medical Garments', to: '/shop?cat=garments' },
  { label: 'About Us', to: '/about' }, { label: 'Contact Us', to: '/contact' }
];
export const faqs = [
  { q: 'How do I select my stocking size?', a: 'Measure your ankle, calf (widest part) and, for thigh-high styles, your thigh in the morning. Match the numbers to the size guide on any product page. If you fall between sizes, contact us before ordering.' },
  { q: 'What compression level should I choose?', a: 'The right level depends on your needs and should be confirmed with your doctor or pharmacist. Our product pages list the levels available for each style.' },
  { q: 'How do I wash compression stockings?', a: 'Hand wash in lukewarm water with mild soap, rinse well, press out water without wringing, and dry flat away from direct heat. Check the care label on your product.' },
  { q: 'How can I track my order?', a: 'Sign in and open My Orders in your account to see each order\u2019s status.' },
  { q: 'What is your return policy?', a: 'Unused items in original packaging can be returned within 7 days of delivery. For hygiene reasons, opened items cannot be returned. (Sample policy \u2013 edit before launch.)' }
];
export const policyPages: Record<string, { title: string; body: string[] }> = {
  shipping: { title: 'Shipping Policy', body: ['Orders are dispatched within 1\u20132 business days.', 'Delivery takes 3\u20137 business days across India.', 'Shipping is free on orders above \u20B9999; otherwise \u20B979 applies.', 'This is sample text \u2013 replace with your real policy.'] },
  returns: { title: 'Return Policy', body: ['Unused items in original sealed packaging can be returned within 7 days of delivery.', 'For hygiene reasons, opened compression garments cannot be returned unless defective.', 'Contact support with your order number to start a return.', 'This is sample text \u2013 replace with your real policy.'] },
  privacy: { title: 'Privacy Policy', body: ['We collect only the details needed to process and deliver your order.', 'We never sell your personal information.', 'This is sample text \u2013 have it reviewed before launch.'] },
  terms: { title: 'Terms & Conditions', body: ['By placing an order you agree to provide accurate details.', 'Product information is for general guidance and is not medical advice. Please consult your doctor for medical needs.', 'This is sample text \u2013 have it reviewed before launch.'] }
};
