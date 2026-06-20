import { 
  Combine, 
  Scissors, 
  Zap, 
  FileText, 
  FileImage, 
  Lock, 
  Unlock, 
  History, 
  Type,
  Trash2,
  Copy,
  RotateCw,
  LayoutGrid,
  Presentation,
  Globe,
  Table,
  FileCode,
  PenTool,
  FileSearch,
  Eraser,
  Wrench,
  Code2,
  Shapes,
  Palette,
  Pencil,
  FileUp,
  FileDown,
  Scan,
  Crop,
  Hash,
  Eye,
  FileJson,
  Languages,
  Briefcase,
  Calculator,
  ShieldCheck,
  Video,
  Music,
  Youtube,
  Cpu,
  Monitor,
  Sparkles,
  Share2,
  FolderSync,
  Download,
  Ruler,
  Search,
  SearchCode,
  Maximize,
  Smile,
  Laptop,
  CheckCircle,
  Play,
  ScissorsLineDash,
  Mic,
  Volume2,
  List,
  DollarSign,
  BarChart3,
  RefreshCw,
  Scale,
  Thermometer,
  HardDrive,
  Box,
  Layers,
  Check,
  Percent,
  Search as SearchIcon,
  Link,
  Shield,
  Clock,
  ListTodo,
  StickyNote,
  Calendar,
  MousePointer2,
  Folder,
  PieChart,
  FileSignature
} from 'lucide-astro';

export const masterCategories = [
  { name: 'PDF Tools', shortName: 'PDF', icon: FileText, ids: ['pdf-convert', 'pdf-edit', 'pdf-security', 'pdf-organize'] },
  { name: 'Image Tools', shortName: 'Image', icon: FileImage, ids: ['image-basic', 'image-ai', 'image-utils'] },
  { name: 'Video Tools', shortName: 'Video', icon: Video, ids: ['video-process', 'video-content'] },
  { name: 'Audio Tools', shortName: 'Audio', icon: Music, ids: ['audio-process', 'audio-ai'] },
  { name: 'YouTube Tools', shortName: 'YT', icon: Youtube, ids: ['yt-download', 'yt-content', 'yt-analytics'] },
  { name: 'Convertors', shortName: 'Conv', icon: RotateCw, ids: ['conv-unit', 'conv-data'] },
  { name: 'CSS Tools', shortName: 'CSS', icon: Code2, ids: ['css-gen'] },
  { name: 'SVG Tools', shortName: 'SVG', icon: Globe, ids: ['svg-tools'] },
  { name: 'Color Tools', shortName: 'Color', icon: Palette, ids: ['color-gen'] },
  { name: 'Developer Tools', shortName: 'Dev', icon: SearchCode, ids: ['dev-format', 'dev-utils'] },
  { name: 'Text Tools', shortName: 'Text', icon: Type, ids: ['text-process'] },
  { name: 'SEO Tools', shortName: 'SEO', icon: Search, ids: ['seo-utils'] },
  { name: 'Design Tools', shortName: 'Design', icon: Pencil, ids: ['design-tools'] },
  { name: 'Calculators', shortName: 'Calc', icon: Calculator, ids: ['calc-basic', 'calc-finance'] },
  { name: 'Security Tools', shortName: 'Secure', icon: ShieldCheck, ids: ['security-tools'] },
  { name: 'Productivity Tools', shortName: 'Pro', icon: Briefcase, ids: ['productivity-tools'] },
  { name: 'File Tools', shortName: 'File', icon: FileUp, ids: ['file-tools'] },
  { name: 'Share Tools', shortName: 'Share', icon: FolderSync, ids: ['share-tools'] },
];

export const toolCategories = [
  // --- PDF TOOLS ---
  {
    name: 'PDF Conversion',
    id: 'pdf-convert',
    icon: RefreshCw,
    tools: [
      { title: 'Word to PDF', description: 'Convert Word docs to PDF.', href: '/word-to-pdf', icon: '/src/assets/img/pdf icons/wordtopdf.svg' },
      { title: 'Excel to PDF', description: 'Convert Excel to PDF.', href: '/excel-to-pdf', icon: '/src/assets/img/pdf icons/ExceltoPdf.svg' },
      { title: 'PPT to PDF', description: 'Convert PowerPoint to PDF.', href: '/ppt-to-pdf', icon: '/src/assets/img/pdf icons/ppttopdf.svg' },
      { title: 'JPG to PDF', description: 'Convert JPG to PDF.', href: '/jpg-to-pdf', icon: '/src/assets/img/pdf icons/jpgtopdf.svg' },
      { title: 'PNG to PDF', description: 'Convert PNG to PDF.', href: '/png-to-pdf', icon: '/src/assets/img/pdf icons/pngtopdf.svg' },
      { title: 'HEIC to PDF', description: 'Convert HEIC to PDF.', href: '/heic-to-pdf', icon: '/src/assets/img/pdf icons/HEICtoPDF.svg' },
      { title: 'TXT to PDF', description: 'Convert TXT to PDF.', href: '/txt-to-pdf', icon: '/src/assets/img/pdf icons/txttopdf.svg' },
      { title: 'PDF to Word', description: 'Convert PDF to Word.', href: '/pdf-to-word', icon: '/src/assets/img/pdf icons/pdftoword.svg' },
      { title: 'PDF to JPG', description: 'Convert PDF to JPG.', href: '/pdf-to-jpg', icon: '/src/assets/img/pdf icons/pdftojpg.svg' },
    ]
  },
  {
    name: 'PDF Edit & Style',
    id: 'pdf-edit',
    icon: Pencil,
    tools: [
      { title: 'PDF Editor', description: 'Edit PDF text and images.', href: '/pdf-editor', icon: '/src/assets/img/pdf icons/edit-pdf.svg' },
      { title: 'PDF OCR', description: 'Make PDF text searchable.', href: '/pdf-ocr', icon: '/src/assets/img/pdf icons/highlight-pdf.svg' },
      { title: 'PDF Sign', description: 'Sign PDF documents.', href: '/pdf-sign', icon: '/src/assets/img/pdf icons/signpdf.svg' },
      { title: 'Fill out PDF', description: 'Fill PDF forms online.', href: '/pdf-fill', icon: '/src/assets/img/pdf icons/filloutpdf.svg' },
      { title: 'PDF Watermark', description: 'Add watermark to PDF.', href: '/add-watermark', icon: '/src/assets/img/pdf icons/annotate-pdf.svg' },
      { title: 'PDF Page Numbering', description: 'Add numbers to pages.', href: '/pdf-numbering', icon: '/src/assets/img/pdf icons/annotate-pdf.svg' },
      { title: 'PDF Rotate', description: 'Rotate PDF pages.', href: '/pdf-rotate', icon: '/src/assets/img/pdf icons/rotatepdf.svg' },
    ]
  },
  {
    name: 'PDF Organize',
    id: 'pdf-organize',
    icon: LayoutGrid,
    tools: [
      { title: 'PDF Merger', description: 'Combine multiple PDFs.', href: '/merge-pdf', icon: '/src/assets/img/pdf icons/merge-pdf.svg' },
      { title: 'PDF Splitter', description: 'Separate PDF pages.', href: '/split-pdf', icon: '/src/assets/img/pdf icons/split-pdf.svg' },
      { title: 'Delete PDF Pages', description: 'Remove pages from PDF.', href: '/pdf-delete-pages', icon: '/src/assets/img/pdf icons/deletepdfpages.svg' },
      { title: 'Extract PDF', description: 'Extract specific pages.', href: '/pdf-extract', icon: '/src/assets/img/pdf icons/extractpdf.svg' },
      { title: 'PDF Organize', description: 'Reorder pages.', href: '/pdf-organize', icon: '/src/assets/img/pdf icons/addpagestopdf.svg' },
      { title: 'PDF Compressor', description: 'Reduce PDF file size.', href: '/compress-pdf', icon: '/src/assets/img/pdf icons/compress-pdf.svg' },
    ]
  },

  // --- IMAGE TOOLS ---
  {
    name: 'Image Basic',
    id: 'image-basic',
    icon: FileImage,
    tools: [
      { title: 'Image Converter', description: 'Change image formats.', href: '#', icon: RefreshCw, comingSoon: true },
      { title: 'Image Compressor', description: 'Reduce image size.', href: '#', icon: Zap, comingSoon: true },
      { title: 'Image Resizer', description: 'Resize image dimensions.', href: '#', icon: Maximize, comingSoon: true },
      { title: 'Image Cropper', description: 'Crop images easily.', href: '#', icon: Crop, comingSoon: true },
      { title: 'Image Editor', description: 'Edit images online.', href: '#', icon: Pencil, comingSoon: true },
    ]
  },
  {
    name: 'Image AI & Advanced',
    id: 'image-ai',
    icon: Sparkles,
    tools: [
      { title: 'Background Remover', description: 'Remove background using AI.', href: '/background-remover', icon: Scissors },
      { title: 'Image Upscaler', description: 'Increase image resolution.', href: '/image-upscaler', icon: Maximize },
      { title: 'AI Image Generator', description: 'Generate images from text.', href: '#', icon: Cpu, comingSoon: true },
      { title: 'Image Filters', description: 'Snapchat & Insta styles.', href: '/image-colorizer', icon: Palette },
      { title: 'Face Swap', description: 'Swap faces in photos.', href: '/face-swap', icon: Smile },
      { title: 'AI Headshot', description: 'Create pro headshots.', href: '#', icon: Monitor, comingSoon: true },
    ]
  },
  {
    name: 'Image Utilities',
    id: 'image-utils',
    icon: Wrench,
    tools: [
      { title: 'Image Watermark', description: 'Protect your images.', href: '/image-watermark', icon: Type },
      { title: 'Screenshot Tools', description: 'Capture your screen.', href: '/screenshot', icon: Laptop },
      { title: 'Image to Text', description: 'Extract text from image.', href: '/image-to-text', icon: FileSearch },
    ]
  },

  // --- VIDEO TOOLS ---
  {
    name: 'Video Processing',
    id: 'video-process',
    icon: Video,
    tools: [
      { title: 'Video Converter', description: 'Change video formats.', href: '#', icon: RefreshCw, comingSoon: true },
      { title: 'Video Compressor', description: 'Reduce video size.', href: '#', icon: Zap, comingSoon: true },
      { title: 'Video Trimmer', description: 'Cut video parts.', href: '#', icon: Scissors, comingSoon: true },
      { title: 'Video Merger', description: 'Join video clips.', href: '#', icon: Combine, comingSoon: true },
    ]
  },
  {
    name: 'Video Content',
    id: 'video-content',
    icon: Play,
    tools: [
      { title: 'GIF Maker', description: 'Create animated GIFs.', href: '#', icon: Shapes, comingSoon: true },
      { title: 'Screen Recorder', description: 'Record your screen.', href: '#', icon: Monitor, comingSoon: true },
      { title: 'AI Video Generator', description: 'Generate video from text.', href: '#', icon: Cpu, comingSoon: true },
      { title: 'Subtitle Editor', description: 'Edit video subtitles.', href: '#', icon: Type, comingSoon: true },
    ]
  },

  // --- AUDIO TOOLS ---
  {
    name: 'Audio Processing',
    id: 'audio-process',
    icon: Music,
    tools: [
      { title: 'Audio Converter', description: 'Change audio formats.', href: '#', icon: RefreshCw, comingSoon: true },
      { title: 'Audio Cutter', description: 'Trim audio files.', href: '#', icon: Scissors, comingSoon: true },
      { title: 'Voice Recorder', description: 'Record your voice.', href: '#', icon: Mic, comingSoon: true },
    ]
  },
  {
    name: 'Audio AI',
    id: 'audio-ai',
    icon: Volume2,
    tools: [
      { title: 'Text to Speech', description: 'Convert text to audio.', href: '#', icon: Type, comingSoon: true },
      { title: 'AI Voice Generator', description: 'Generate realistic voices.', href: '#', icon: Cpu, comingSoon: true },
      { title: 'Noise Removal', description: 'Clean up audio noise.', href: '#', icon: Eraser, comingSoon: true },
    ]
  },

  // --- YOUTUBE TOOLS ---
  {
    name: 'YT Downloaders',
    id: 'yt-download',
    icon: Download,
    tools: [
      { title: 'Thumbnail Downloader', description: 'Get YT thumbnails.', href: '#', icon: FileImage, comingSoon: true },
      { title: 'Video Downloader', description: 'Download YT videos.', href: '#', icon: Download, comingSoon: true },
      { title: 'Shorts Downloader', description: 'Download YT Shorts.', href: '#', icon: Zap, comingSoon: true },
    ]
  },
  {
    name: 'YT Content Gen',
    id: 'yt-content',
    icon: Sparkles,
    tools: [
      { title: 'Thumbnail Generator', description: 'Create YT thumbnails.', href: '#', icon: Palette, comingSoon: true },
      { title: 'Title Generator', description: 'Catchy YT titles.', href: '#', icon: Type, comingSoon: true },
      { title: 'Description Generator', description: 'Optimize descriptions.', href: '#', icon: FileText, comingSoon: true },
    ]
  },
  {
    name: 'YT Analytics',
    id: 'yt-analytics',
    icon: BarChart3,
    tools: [
      { title: 'Channel Analytics', description: 'Track channel growth.', href: '#', icon: BarChart3, comingSoon: true },
      { title: 'Revenue Calculator', description: 'Estimate YT earnings.', href: '#', icon: DollarSign, comingSoon: true },
    ]
  },

  // --- CONVERTORS ---
  {
    name: 'Unit Convertors',
    id: 'conv-unit',
    icon: RefreshCw,
    tools: [
      { title: 'Unit Converter', description: 'Convert any units.', href: '#', icon: RefreshCw, comingSoon: true },
      { title: 'Currency Converter', description: 'Live exchange rates.', href: '#', icon: DollarSign, comingSoon: true },
      { title: 'Time Converter', description: 'Convert timezones.', href: '#', icon: Clock, comingSoon: true },
    ]
  },
  {
    name: 'Data & Measurement',
    id: 'conv-data',
    icon: Scale,
    tools: [
      { title: 'Temperature Converter', description: 'Celsius to Fahrenheit.', href: '#', icon: Thermometer, comingSoon: true },
      { title: 'Data Storage', description: 'MB to GB converter.', href: '#', icon: HardDrive, comingSoon: true },
    ]
  },

  // --- CSS TOOLS ---
  {
    name: 'CSS Generators',
    id: 'css-gen',
    icon: Code2,
    tools: [
      { title: 'CSS Gradient', description: 'Create CSS gradients.', href: '#', icon: Palette, comingSoon: true },
      { title: 'CSS Button', description: 'Design CSS buttons.', href: '#', icon: Box, comingSoon: true },
      { title: 'CSS Animation', description: 'Gen CSS animations.', href: '#', icon: Zap, comingSoon: true },
      { title: 'CSS Glassmorphism', description: 'Glass effect generator.', href: '#', icon: Layers, comingSoon: true },
    ]
  },

  // --- SVG TOOLS ---
  {
    name: 'SVG Utilities',
    id: 'svg-tools',
    icon: Globe,
    tools: [
      { title: 'SVG Optimizer', description: 'Reduce SVG file size.', href: '#', icon: Zap, comingSoon: true },
      { title: 'SVG to PNG', description: 'Convert SVG to image.', href: '#', icon: FileImage, comingSoon: true },
      { title: 'SVG Icon Gen', description: 'Generate SVG icons.', href: '#', icon: LayoutGrid, comingSoon: true },
    ]
  },

  // --- COLOR TOOLS ---
  {
    name: 'Color Generators',
    id: 'color-gen',
    icon: Palette,
    tools: [
      { title: 'Color Picker', description: 'Select any color.', href: '#', icon: Palette, comingSoon: true },
      { title: 'Palette Generator', description: 'Create color schemes.', href: '#', icon: Shapes, comingSoon: true },
      { title: 'Contrast Checker', description: 'Check accessibility.', href: '#', icon: Check, comingSoon: true },
    ]
  },

  // --- DEVELOPER TOOLS ---
  {
    name: 'Code Formatters',
    id: 'dev-format',
    icon: FileCode,
    tools: [
      { title: 'JSON Formatter', description: 'Prettify JSON code.', href: '#', icon: FileJson, comingSoon: true },
      { title: 'HTML Formatter', description: 'Format HTML source.', href: '#', icon: Globe, comingSoon: true },
      { title: 'SQL Formatter', description: 'Format SQL queries.', href: '#', icon: Table, comingSoon: true },
    ]
  },
  {
    name: 'Dev Utilities',
    id: 'dev-utils',
    icon: Wrench,
    tools: [
      { title: 'Regex Tester', description: 'Test regex patterns.', href: '#', icon: SearchCode, comingSoon: true },
      { title: 'JWT Decoder', description: 'Decode JWT tokens.', href: '#', icon: Lock, comingSoon: true },
      { title: 'UUID Generator', description: 'Generate unique IDs.', href: '#', icon: Hash, comingSoon: true },
    ]
  },

  // --- TEXT TOOLS ---
  {
    name: 'Text Processing',
    id: 'text-process',
    icon: Type,
    tools: [
      { title: 'Word Counter', description: 'Count words and chars.', href: '#', icon: List, comingSoon: true },
      { title: 'Case Converter', description: 'Upper/Lower case.', href: '#', icon: Type, comingSoon: true },
      { title: 'Text Diff', description: 'Compare two texts.', href: '#', icon: Combine, comingSoon: true },
      { title: 'Markdown Editor', description: 'Online MD editor.', href: '#', icon: FileCode, comingSoon: true },
    ]
  },

  // --- SEO TOOLS ---
  {
    name: 'SEO Utilities',
    id: 'seo-utils',
    icon: Search,
    tools: [
      { title: 'Keyword Research', description: 'Find SEO keywords.', href: '#', icon: SearchIcon, comingSoon: true },
      { title: 'Sitemap Gen', description: 'Generate XML sitemaps.', href: '#', icon: Globe, comingSoon: true },
      { title: 'Page Speed', description: 'Check site speed.', href: '#', icon: Zap, comingSoon: true },
    ]
  },

  // --- DESIGN TOOLS ---
  {
    name: 'Design Assets',
    id: 'design-tools',
    icon: Pencil,
    tools: [
      { title: 'Logo Maker', description: 'Create simple logos.', href: '#', icon: Palette, comingSoon: true },
      { title: 'Mockup Gen', description: 'Create device mockups.', href: '#', icon: Monitor, comingSoon: true },
      { title: 'Icon Generator', description: 'Generate app icons.', href: '#', icon: LayoutGrid, comingSoon: true },
    ]
  },

  // --- CALCULATORS ---
  {
    name: 'Basic Calcs',
    id: 'calc-basic',
    icon: Calculator,
    tools: [
      { title: 'Age Calculator', description: 'Calculate exact age.', href: '#', icon: Clock, comingSoon: true },
      { title: 'BMI Calculator', description: 'Check your health.', href: '#', icon: Scale, comingSoon: true },
      { title: 'Time Calculator', description: 'Add or subtract time.', href: '#', icon: History, comingSoon: true },
    ]
  },
  {
    name: 'Finance Calcs',
    id: 'calc-finance',
    icon: DollarSign,
    tools: [
      { title: 'EMI Calculator', description: 'Calculate loan EMIs.', href: '#', icon: DollarSign, comingSoon: true },
      { title: 'GST Calculator', description: 'Calculate tax values.', href: '#', icon: Percent, comingSoon: true },
    ]
  },

  // --- SECURITY TOOLS ---
  {
    name: 'Security Utils',
    id: 'security-tools',
    icon: Shield,
    tools: [
      { title: 'Password Gen', description: 'Create secure pass.', href: '#', icon: Lock, comingSoon: true },
      { title: 'SSL Checker', description: 'Check SSL status.', href: '#', icon: Shield, comingSoon: true },
      { title: 'IP Lookup', description: 'Track IP address.', href: '#', icon: Globe, comingSoon: true },
    ]
  },

  // --- PRODUCTIVITY TOOLS ---
  {
    name: 'Focus & Tasks',
    id: 'productivity-tools',
    icon: ListTodo,
    tools: [
      { title: 'Pomodoro Timer', description: 'Work in focus blocks.', href: '#', icon: Clock, comingSoon: true },
      { title: 'To-Do List', description: 'Manage your tasks.', href: '#', icon: ListTodo, comingSoon: true },
      { title: 'Sticky Notes', description: 'Quick online notes.', href: '#', icon: StickyNote, comingSoon: true },
    ]
  },

  // --- FILE TOOLS ---
  {
    name: 'File Management',
    id: 'file-tools',
    icon: Folder,
    tools: [
      { title: 'ZIP Extractor', description: 'Extract ZIP files.', href: '#', icon: FileUp, comingSoon: true },
      { title: 'Metadata Viewer', description: 'View file metadata.', href: '#', icon: Eye, comingSoon: true },
      { title: 'Duplicate Finder', description: 'Find same files.', href: '#', icon: Copy, comingSoon: true },
    ]
  },

  // --- SHARE TOOLS ---
  {
    name: 'Share Tools',
    id: 'share-tools',
    icon: FolderSync,
    tools: [
      { title: 'File Share', description: 'Direct P2P file share.', href: '/file-share', icon: FileUp },
      { title: 'Text Share', description: 'Secure text sharing.', href: '/text-share', icon: Type },
      { title: 'Receive File', description: 'Receive via 6-digit code.', href: '/receive-file', icon: Download },
    ]
  },

  // --- UTILITY TOOLS ---
  {
    name: 'Utility Tools',
    id: 'utility',
    icon: Wrench,
    tools: [
      { title: 'Online Ruler', description: 'High-precision screen ruler.', href: '/ruler', icon: Ruler },
    ]
  },
];
