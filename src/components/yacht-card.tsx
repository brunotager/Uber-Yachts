"use client";

import { MapPin, Users, Star, Heart, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

interface YachtCardProps {
  yacht: Yacht;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBook: () => void;
}

export function YachtCard({ yacht, isFavorite, onToggleFavorite, onBook }: YachtCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border dark:border-gray-700">
      {/* Image */}
      <div className="relative">
        <div className="aspect-video relative overflow-hidden bg-gray-200 dark:bg-gray-700">
          <img
            src={yacht.imageUrl}
            alt={yacht.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={() => onToggleFavorite(yacht.id)}
          className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-gray-800 transition-all shadow-lg"
        >
          <Heart
            className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600 dark:text-gray-300"}`}
          />
        </button>

        {/* Availability Badge */}
        <div className="absolute top-3 left-3">
          <Badge
            variant={yacht.available ? "default" : "secondary"}
            className={yacht.available ? "bg-green-500 hover:bg-green-600" : "bg-gray-500 dark:bg-gray-600"}
          >
            {yacht.available ? "Available" : "Booked"}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {yacht.name}
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mb-2">
              <MapPin className="h-4 w-4"/>
              <span>{yacht.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400"/>
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{yacht.rating}</span>
            <span className="text-xs text-gray-600 dark:text-gray-400">({yacht.reviews})</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{yacht.provider}</p>

        {/* Yacht Details */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4"/>
            <span>{yacht.capacity} guests</span>
          </div>
          <div className="flex items-center gap-1">
            <Anchor className="h-4 w-4"/>
            <span>{yacht.length}ft</span>
          </div>
          <Badge variant="outline" className="text-xs dark:border-gray-600 dark:text-gray-300">
            {yacht.type}
          </Badge>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {yacht.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full"
            >
              {feature}
            </span>
          ))}
          {yacht.features.length > 3 && (
            <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
              +{yacht.features.length - 3} more
            </span>
          )}
        </div>

        {/* Price and Book Button */}
        <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${yacht.pricePerDay.toLocaleString()}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">/day</span>
            </div>
          </div>
          <Button
            onClick={onBook}
            disabled={!yacht.available}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {yacht.available ? "Book Now" : "Unavailable"}
          </Button>
        </div>
      </div>
    </div>
  );
}