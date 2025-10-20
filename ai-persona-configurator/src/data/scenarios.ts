import { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: 'shipping_delay',
    title: 'Shipping Delay',
    customerMessage: "Where is my order? It was supposed to arrive yesterday!",
    context: "Customer ordered a product 5 days ago with 3-day shipping. Weather caused a 2-day delay."
  },
  {
    id: 'refund_request',
    title: 'Refund Request',
    customerMessage: "This product doesn't work as advertised. I want a full refund.",
    context: "Customer purchased premium headphones 2 weeks ago. Product is within return window."
  },
  {
    id: 'product_question',
    title: 'Product Inquiry',
    customerMessage: "What sizes do you have available for the winter jacket?",
    context: "Customer browsing winter jacket product page. All standard sizes in stock."
  },
  {
    id: 'account_issue',
    title: 'Account Access',
    customerMessage: "I can't log into my account. I forgot my password.",
    context: "Customer attempting to access account. Email verified, no security flags."
  }
];
