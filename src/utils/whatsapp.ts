import { COMPANY } from '~/data/site';

// 每个页面的预填语不同，收到消息即可判断客户来自哪个页面
const TOPICS: Record<string, string> = {
  '/': "I'm interested in sourcing products from China.",
  '/about': "I've been reading about your team and would like to discuss sourcing.",
  '/contact': "I'd like to discuss a sourcing request.",
  '/services': "I'd like to ask about your China sourcing services.",
  '/1688-agent': "I'd like help buying from 1688.",
  '/services/sourcing-purchasing': "I'd like help finding a supplier in China.",
  '/services/quality-control': "I'd like to ask about quality inspection or a factory audit.",
  '/services/private-label': "I'd like to ask about private label and custom packaging.",
  '/services/product-development': "I'd like to discuss a product development project.",
  '/services/shipping-consolidation': "I'd like a quote for consolidation and shipping from China.",
  '/services/amazon-fba': "I'd like to ask about Amazon FBA prep and shipping.",
  '/services/dropshipping': "I'd like to ask about dropshipping fulfillment.",
  '/services/photography-design': "I'd like to ask about product photography and design.",
  '/products': "I'd like a quote for a product I want to source.",
  '/pricing': "I'd like to know which sourcing plan fits my order.",
  '/payment': "I've got a question about payment terms.",
  '/case-studies': 'I saw your case studies and would like to discuss my project.',
  '/blog/how-to-import-from-china': 'I read your guide on importing from China and have a question.',
  '/blog/quality-control-inspection-guide': 'I read your inspection guide and have a question.',
  '/thank-you': "I've just sent an inquiry and would like to follow up.",
  '/affiliates': "I'm interested in your affiliate program.",
  '/privacy': 'I have a question about your privacy policy.',
  '/terms': 'I have a question about your terms of service.',
};

export const getWhatsappMessage = (pathname: string): string => {
  const path = pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  const isBlog = /^\/(blog|category|tag)(\/|$)/.test(path);
  const topic = TOPICS[path] ?? (isBlog ? "I've been reading your sourcing guides and have a question." : TOPICS['/']);
  return `Hi ${COMPANY.brand}, ${topic}`;
};
