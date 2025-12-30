import { 
  Layout, 
  Server, 
  ShieldCheck, 
  CloudUpload, 
  Zap, 
  Database, 
  Webhook, 
  Palette, 
  Gauge, 
  Bug 
} from 'lucide-react';

export const categories = [
  { name: 'Frontend Issues', icon: Layout  },
  { name: 'Backend Issues', icon: Server },
  { name: 'Auth & Security', icon: ShieldCheck },
  { name: 'Deployment & DevOps', icon: CloudUpload },
  { name: 'Logic & Optimization', icon: Zap },
  { name: 'Database Issues', icon: Database },
  { name: 'API Issues', icon: Webhook },
  { name: 'UI/UX Issues', icon: Palette },
  { name: 'Performance Issues', icon: Gauge },
  { name: 'Bugs & Errors', icon: Bug },
];