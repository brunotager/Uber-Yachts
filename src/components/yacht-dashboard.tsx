"use client";

import { useState } from "react";
import { Search, MapPin, Calendar as CalendarIcon, Users, Anchor, Menu, User, Heart, Bell, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { YachtCard } from "./yacht-card";
import { FilterPanel } from "./filter-panel";
import { AuthModal } from "./auth-modal";
import { ThemeToggle } from "./theme-toggle";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";

interface Yacht {
  id: string;
  name: string;
  location: string;
  provider: string;
  capacity: number;
  pricePerDay: number;
  rating: number;
  reviews: number;
  available: boolean;
  imageUrl: string;
  type: string;
  length: number;
  features: string[];
}

const mockYachts: Yacht[] = [
  {
    id: "1",
    name: "Aegean Dream",
    location: "Santorini, Greece",
    provider: "Mediterranean Charters",
    capacity: 8,
    pricePerDay: 1200,
    rating: 4.9,
    reviews: 127,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80",
    type: "Motor Yacht",
    length: 45,
    features: ["Captain Included", "Snorkeling Gear", "WiFi", "Bar"]
  },
  {
    id: "2",
    name: "Island Hopper",
    location: "Mykonos, Greece",
    provider: "Greek Island Yachts",
    capacity: 12,
    pricePerDay: 1800,
    rating: 4.8,
    reviews: 89,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=800&q=80",
    type: "Catamaran",
    length: 52,
    features: ["Captain Included", "Chef Service", "Water Sports", "Jacuzzi"]
  },
  {
    id: "3",
    name: "Caribbean Pearl",
    location: "St. Lucia, Caribbean",
    provider: "Caribbean Luxury Yachts",
    capacity: 10,
    pricePerDay: 2500,
    rating: 5.0,
    reviews: 203,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    type: "Sailing Yacht",
    length: 60,
    features: ["Captain & Crew", "Gourmet Dining", "Diving Equipment", "Kayaks"]
  },
  {
    id: "4",
    name: "Azure Explorer",
    location: "Dubrovnik, Croatia",
    provider: "Adriatic Adventures",
    capacity: 6,
    pricePerDay: 950,
    rating: 4.7,
    reviews: 64,
    available: false,
    imageUrl: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=800&q=80",
    type: "Motor Yacht",
    length: 38,
    features: ["Captain Included", "Fishing Gear", "BBQ", "Sunbeds"]
  },
  {
    id: "5",
    name: "Pacific Breeze",
    location: "Phuket, Thailand",
    provider: "Thai Sea Charters",
    capacity: 15,
    pricePerDay: 2200,
    rating: 4.9,
    reviews: 156,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=800&q=80",
    type: "Catamaran",
    length: 65,
    features: ["Full Crew", "Spa Services", "Entertainment System", "Jet Skis"]
  },
  {
    id: "6",
    name: "Mediterranean Star",
    location: "Ibiza, Spain",
    provider: "Balearic Yacht Club",
    capacity: 8,
    pricePerDay: 1600,
    rating: 4.8,
    reviews: 92,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    type: "Motor Yacht",
    length: 48,
    features: ["Captain Included", "Sound System", "Water Toys", "Champagne Bar"]
  },
  {
    id: "7",
    name: "Sunset Voyager",
    location: "Bali, Indonesia",
    provider: "Indonesian Yacht Services",
    capacity: 10,
    pricePerDay: 1400,
    rating: 4.6,
    reviews: 78,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1566024287286-457247b70310?w=800&q=80",
    type: "Sailing Yacht",
    length: 50,
    features: ["Captain & Guide", "Snorkeling Tours", "Traditional Cuisine", "Paddleboards"]
  },
  {
    id: "8",
    name: "Nordic Spirit",
    location: "Bergen, Norway",
    provider: "Fjord Yacht Charters",
    capacity: 6,
    pricePerDay: 1100,
    rating: 4.9,
    reviews: 45,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1580541631950-7282082b53ce?w=800&q=80",
    type: "Motor Yacht",
    length: 42,
    features: ["Captain Included", "Heated Cabin", "Fishing Equipment", "Sauna"]
  }
];

export function YachtDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [showFilters, setShowFilters] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("recommended");
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 5000,
    minCapacity: 0,
    yachtType: "all",
    availableOnly: true
  });

  const filteredYachts = mockYachts.filter(yacht => {
    const matchesSearch = yacht.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         yacht.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = !location || yacht.location.toLowerCase().includes(location.toLowerCase());
    const matchesPrice = yacht.pricePerDay >= filters.minPrice && yacht.pricePerDay <= filters.maxPrice;
    const matchesCapacity = yacht.capacity >= filters.minCapacity;
    const matchesType = filters.yachtType === "all" || yacht.type === filters.yachtType;
    const matchesAvailability = !filters.availableOnly || yacht.available;
    
    return matchesSearch && matchesLocation && matchesPrice && matchesCapacity && matchesType && matchesAvailability;
  });

  const sortedYachts = [...filteredYachts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.pricePerDay - b.pricePerDay;
      case "price-high":
        return b.pricePerDay - a.pricePerDay;
      case "rating":
        return b.rating - a.rating;
      case "capacity":
        return b.capacity - a.capacity;
      default:
        return 0;
    }
  });

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
  };

  const toggleFavorite = (yachtId: string) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setFavorites(prev => 
      prev.includes(yachtId) 
        ? prev.filter(id => id !== yachtId)
        : [...prev, yachtId]
    );
  };

  const getSortLabel = () => {
    switch (sortBy) {
      case "price-low":
        return "Price: Low to High";
      case "price-high":
        return "Price: High to Low";
      case "rating":
        return "Highest Rated";
      case "capacity":
        return "Capacity";
      default:
        return "Recommended";
    }
  };

  const getDateRangeText = () => {
    if (!dateRange?.from) return "Select dates";
    if (!dateRange.to) return format(dateRange.from, "MMM dd, yyyy");
    return `${format(dateRange.from, "MMM dd")} - ${format(dateRange.to, "MMM dd, yyyy")}`;
  };

  const getDayCount = () => {
    if (!dateRange?.from || !dateRange?.to) return 0;
    const diffTime = Math.abs(dateRange.to.getTime() - dateRange.from.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-2 rounded-lg">
                <Anchor className="h-6 w-6 text-white"/>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                YachtHop
              </span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Explore
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Destinations
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                How it Works
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              {isAuthenticated ? (
                <>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5"/>
                    <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Heart className="h-5 w-5"/>
                  </Button>
                  <Button variant="outline" size="icon">
                    <User className="h-5 w-5"/>
                  </Button>
                </>
              ) : (
                <Button onClick={() => setShowAuthModal(true)} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                  Sign In
                </Button>
              )}
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5"/>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 dark:from-blue-900 dark:via-cyan-900 dark:to-blue-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Your Perfect Yacht Experience
            </h1>
            <p className="text-xl text-blue-100 dark:text-blue-200 max-w-2xl mx-auto">
              Island hopping made easy. Compare and book luxury yachts from trusted providers worldwide.
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500"/>
                <Input
                  placeholder="Where to?"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 h-12 text-gray-900 dark:text-gray-100 dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-12 justify-start text-left font-normal dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-700"
                  >
                    <CalendarIcon className="mr-2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                    <span className={!dateRange?.from ? "text-gray-500 dark:text-gray-400" : ""}>
                      {getDateRangeText()}
                    </span>
                    {getDayCount() > 0 && (
                      <span className="ml-auto text-xs text-gray-500 dark:text-gray-400">
                        {getDayCount()} {getDayCount() === 1 ? "day" : "days"}
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500"/>
                <Input
                  type="number"
                  placeholder="Guests"
                  min="1"
                  className="pl-10 h-12 text-gray-900 dark:text-gray-100 dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500"/>
                <Input
                  placeholder="Search yachts, locations, or providers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-gray-900 dark:text-gray-100 dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
              <Button 
                onClick={() => setShowFilters(!showFilters)}
                variant="outline"
                className="h-12 px-6 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700"
              >
                Filters
              </Button>
              <Button className="h-12 px-8 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <aside className="w-80 shrink-0">
              <FilterPanel filters={filters} setFilters={setFilters} />
            </aside>
          )}

          {/* Yacht Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Available Yachts
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {filteredYachts.length} yacht{filteredYachts.length !== 1 ? "s" : ""} found
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="min-w-[180px] justify-between">
                    {getSortLabel()}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[180px]">
                  <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                    <DropdownMenuRadioItem value="recommended">
                      Recommended
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="price-low">
                      Price: Low to High
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="price-high">
                      Price: High to Low
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="rating">
                      Highest Rated
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="capacity">
                      Capacity
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {filteredYachts.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                  <Anchor className="h-12 w-12 text-gray-400 dark:text-gray-600"/>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  No yachts found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your filters or search criteria
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {sortedYachts.map((yacht) => (
                  <YachtCard
                    key={yacht.id}
                    yacht={yacht}
                    isFavorite={favorites.includes(yacht.id)}
                    onToggleFavorite={toggleFavorite}
                    onBook={() => !isAuthenticated && setShowAuthModal(true)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white mt-20 border-t dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-2 rounded-lg">
                  <Anchor className="h-5 w-5 text-white"/>
                </div>
                <span className="text-lg font-bold">YachtHop</span>
              </div>
              <p className="text-gray-400 dark:text-gray-500 text-sm">
                Your gateway to unforgettable yacht experiences around the world.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cancellation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8 text-center text-sm text-gray-400 dark:text-gray-500">
            <p>© 2024 YachtHop. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}