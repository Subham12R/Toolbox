import Link from 'next/link';
import { Image, Video, Code, Calculator, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const toolCategories = [
    {
      category: 'Image Tools',
      icon: Image,
      color: 'text-blue-500',
      tools: [
        { name: 'Background Remover', href: '/image-tools/background-remover', description: 'Remove image backgrounds' },
        { name: 'Compress', href: '/image-tools/compress', description: 'Reduce image file size' },
        { name: 'Enhance', href: '/image-tools/enhance', description: 'Improve image quality' },
        { name: 'Convert', href: '/image-tools/convert', description: 'Change image formats' },
      ],
    },
    {
      category: 'Video Tools',
      icon: Video,
      color: 'text-purple-500',
      tools: [
        { name: 'Download', href: '/video-tools/download', description: 'Download videos from platforms' },
        { name: 'Convert', href: '/video-tools/convert', description: 'Convert video formats' },
        { name: 'Compress', href: '/video-tools/compress', description: 'Reduce video file size' },
        { name: 'Extract Audio', href: '/video-tools/extract-audio', description: 'Extract audio from videos' },
      ],
    },
    {
      category: 'Dev Tools',
      icon: Code,
      color: 'text-green-500',
      tools: [
        { name: 'Gradient Generator', href: '/dev-tools/gradient-generator', description: 'Create CSS gradients' },
        { name: 'UUID Generator', href: '/dev-tools/uuid-generator', description: 'Generate unique IDs' },
        { name: 'Color Tools', href: '/dev-tools/color-tools', description: 'Convert color formats' },
        { name: 'QR Generator', href: '/dev-tools/qr-generator', description: 'Generate QR codes' },
      ],
    },
    {
      category: 'Utilities',
      icon: Calculator,
      color: 'text-orange-500',
      tools: [
        { name: 'Calculator', href: '/utilities/calculator', description: 'Perform calculations' },
        { name: 'Currency Converter', href: '/utilities/currency-converter', description: 'Convert currencies' },
        { name: 'Unit Converter', href: '/utilities/unit-converter', description: 'Convert units' },
        { name: 'Random Tools', href: '/utilities/random-tools', description: 'Generate random data' },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Quick access to all your tools</p>
      </div>

      <div className="space-y-8">
        {toolCategories.map((category) => (
          <div key={category.category} className="border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <category.icon className={`size-6 ${category.color}`} />
              <h2 className="text-2xl font-semibold">{category.category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group p-4 rounded-md border hover:border-primary transition-all hover:shadow-md"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>
                    <ArrowRight className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm text-muted-foreground">{tool.description}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
