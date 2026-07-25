import { Box, Mail, MessageCircle, Phone, RotateCcw } from "lucide-react";

import type { ContactDetail, FaqItem, SupportTopic } from "@/src/components/contact/types/contact";

export const supportTopics: SupportTopic[] = [
  { title: "Order support", description: "Track deliveries, update an order, or get help with a purchase.", icon: Box },
  { title: "Product questions", description: "Ask about features, compatibility, and recommendations.", icon: MessageCircle },
  { title: "Returns & refunds", description: "Start a return or check the status of a refund.", icon: RotateCcw },
];

export const contactDetails: ContactDetail[] = [
  { label: "Email", value: "support@orvexa.com", href: "mailto:support@orvexa.com", icon: Mail },
  { label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567", icon: Phone },
];

export const faqItems: FaqItem[] = [
  { question: "Where is my order?", answer: "Use your order confirmation email to track your delivery, or contact our support team for help." },
  { question: "How do I return an item?", answer: "Start a return through your account or send us a message with your order number." },
  { question: "How long does shipping take?", answer: "Most orders are processed within one business day and delivery times appear during checkout." },
  { question: "What payment methods do you accept?", answer: "We accept major debit and credit cards along with the payment methods shown at checkout." },
];
