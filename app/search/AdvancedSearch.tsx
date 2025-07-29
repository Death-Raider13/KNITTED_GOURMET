import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Search, X } from 'lucide-react';

interface SearchFilters {
  query: string;
  category: string;
  priceRange: [number, number];
  location: string;
  vendor: string;
  inStock: boolean;
  featured: boolean;
  sortBy: string;
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  onClear: () => void;
}

export const AdvancedSearch: React.FC<AdvancedSearchProps> = ({ onSearch, onClear }) => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'all',
    priceRange: [0, 50000],
    location: 'all',
    vendor: '',
    inStock: false,
    featured: false,
    sortBy: 'relevance',
  });

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'nigerian-confectioneries', label: 'Nigerian Confectioneries' },
    { value: 'crocheted-bags-purses', label: 'Crocheted Bags & Purses' },
    { value: 'nigerian-clothing', label: 'Nigerian Clothing' },
    { value: 'nigerian-accessories', label: 'Nigerian Accessories' },
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'lagos', label: 'Lagos' },
    { value: 'abuja', label: 'Abuja' },
    { value: 'kano', label: 'Kano' },
    { value: 'port-harcourt', label: 'Port Harcourt' },
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' },
  ];

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleClear = () => {
    const clearedFilters: SearchFilters = {
      query: '',
      category: 'all',
      priceRange: [0, 50000],
      location: 'all',
      vendor: '',
      inStock: false,
      featured: false,
      sortBy: 'relevance',
    };
    setFilters(clearedFilters);
    onClear();
  };

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Auto-search when filters change (with debounce for query)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(filters);
    }, filters.query ? 500 : 0); // Debounce search input, immediate for other filters

    return () => clearTimeout(timeoutId);
  }, [filters, onSearch]);

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Search Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search Query */}
        <div className="space-y-2">
          <Label htmlFor="search-query">Search Products</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="search-query"
              placeholder="Search for products..."
              value={filters.query}
              onChange={(e) => updateFilter('query', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label>Price Range (₦)</Label>
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => updateFilter('priceRange', value as [number, number])}
              max={50000}
              min={0}
              step={500}
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>₦{filters.priceRange[0].toLocaleString()}</span>
            <span>₦{filters.priceRange[1].toLocaleString()}</span>
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label>Location</Label>
          <Select value={filters.location} onValueChange={(value) => updateFilter('location', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((location) => (
                <SelectItem key={location.value} value={location.value}>
                  {location.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vendor */}
        <div className="space-y-2">
          <Label htmlFor="vendor-search">Vendor</Label>
          <Input
            id="vendor-search"
            placeholder="Search by vendor name..."
            value={filters.vendor}
            onChange={(e) => updateFilter('vendor', e.target.value)}
          />
        </div>

        {/* Sort By */}
        <div className="space-y-2">
          <Label>Sort By</Label>
          <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Checkboxes */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="in-stock"
              checked={filters.inStock}
              onCheckedChange={(checked) => updateFilter('inStock', checked)}
            />
            <Label htmlFor="in-stock" className="text-sm">
              In Stock Only
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="featured"
              checked={filters.featured}
              onCheckedChange={(checked) => updateFilter('featured', checked)}
            />
            <Label htmlFor="featured" className="text-sm">
              Featured Products Only
            </Label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-4 border-t">
          <Button 
            onClick={handleSearch} 
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <Search className="h-4 w-4 mr-2" />
            Search Products
          </Button>
          
          <Button 
            onClick={handleClear} 
            variant="outline" 
            className="w-full"
          >
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        </div>

        {/* Active Filters Summary */}
        {(filters.query || filters.category !== 'all' || filters.location !== 'all' || 
          filters.vendor || filters.inStock || filters.featured) && (
          <div className="pt-4 border-t">
            <Label className="text-sm font-medium mb-2 block">Active Filters:</Label>
            <div className="flex flex-wrap gap-1">
              {filters.query && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                  "{filters.query}"
                </span>
              )}
              {filters.category !== 'all' && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                  {categories.find(c => c.value === filters.category)?.label}
                </span>
              )}
              {filters.location !== 'all' && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                  {locations.find(l => l.value === filters.location)?.label}
                </span>
              )}
              {filters.vendor && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">
                  Vendor: {filters.vendor}
                </span>
              )}
              {filters.inStock && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-800">
                  In Stock
                </span>
              )}
              {filters.featured && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                  Featured
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
