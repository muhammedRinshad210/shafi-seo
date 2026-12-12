import { ArrowUp } from 'lucide-react';
import { Brand } from './Navbar';
import { AudioToggle } from './AudioToggle';

const year = new Date().getFullYear();
export function Footer() {
  return (
    <footer className="wrap bottom">
      <Brand />
      <span>© {year} Shafi SEO</span>
      <AudioToggle />
      <a href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
