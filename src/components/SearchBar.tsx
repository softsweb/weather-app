import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-md mx-auto p-4">
      <div className="glass-card rounded-full p-2 flex items-center gap-2">
        <Input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-transparent border-none text-white placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg"
        />
        <Button
          type="submit"
          size="icon"
          className="rounded-full bg-white/20 hover:bg-white/30 border-none"
        >
          <Search className="w-5 h-5 text-white" />
        </Button>
      </div>
    </form>
  );
};
