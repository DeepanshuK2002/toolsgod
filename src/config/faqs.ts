import { 
  Shield, 
  Zap, 
  FileText, 
  Lock, 
  HelpCircle,
  Scissors,
  Combine,
  Image as ImageIcon
} from 'lucide-astro';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  name: string;
  id: string;
  icon: any;
  items: FAQItem[];
}

export const faqs: FAQCategory[] = [
  {
    name: 'General',
    id: 'general',
    icon: HelpCircle,
    items: [
      { 
        question: 'Is ToolsGod really free?', 
        answer: 'Yes, all our tools are free to use with no hidden costs, subscriptions, or watermarks. We believe professional PDF tools should be accessible to everyone.' 
      },
      { 
        question: 'Do I need to register or create an account?', 
        answer: 'No registration is required. We want you to be able to use our tools immediately without any friction or giving away your personal information.' 
      },
      { 
        question: 'Is there a file size limit?', 
        answer: 'Since most processing happens locally in your browser, the limit depends on your computer\'s memory and browser capabilities. Generally, we support files up to 100MB without issues.' 
      },
      {
        question: 'What browsers are supported?',
        answer: 'ToolsGod works on all modern browsers, including Chrome, Firefox, Safari, and Edge. For the best performance, we recommend using the latest version of your preferred browser.'
      }
    ]
  },
  {
    name: 'Privacy & Security',
    id: 'privacy',
    icon: Shield,
    items: [
      { 
        question: 'Where are my files stored?', 
        answer: 'Your files are never stored. Most of our tools process files directly in your browser using client-side technologies. Your data never leaves your computer.' 
      },
      { 
        question: 'Is it safe to use ToolsGod for sensitive documents?', 
        answer: 'Absolutely. Since the processing is local, your sensitive documents are never uploaded to a server, making ToolsGod one of the most secure ways to handle PDF files.' 
      },
      {
        question: 'Does ToolsGod use cookies?',
        answer: 'We use minimal cookies only for essential site functionality and to remember your theme preference. We do not use tracking or advertising cookies.'
      }
    ]
  },
  {
    name: 'Merging & Splitting',
    id: 'organize',
    icon: Combine,
    items: [
      {
        question: 'Can I reorder pages after uploading?',
        answer: 'Yes, in our Merge tool, you can drag and drop your uploaded files to change their order before merging them into a single PDF.'
      },
      {
        question: 'How many files can I merge at once?',
        answer: 'You can merge dozens of files at once. The only real limit is your browser\'s memory.'
      }
    ]
  },
  {
    name: 'Conversion',
    id: 'conversion',
    icon: FileText,
    items: [
      {
        question: 'Will my formatting be preserved during conversion?',
        answer: 'We strive to maintain the exact formatting of your original documents. However, complex layouts or custom fonts can occasionally lead to minor variations.'
      },
      {
        question: 'Can I convert images to PDF?',
        answer: 'Yes, our Image to PDF tool (coming soon) will allow you to convert JPG, PNG, and other common image formats into a single, high-quality PDF document.'
      }
    ]
  }
];
