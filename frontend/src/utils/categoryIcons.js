import {
  Utensils, Car, Shirt, HeartPulse, Book, Music,
  PawPrint, BookOpen, Circle, CircleDollarSign,
  ShoppingBag, Home, Plane, Coffee, Gift, Tag,
  Zap, Wifi, Smartphone, GraduationCap, Dumbbell,
  Bus, Bike, Train, UtensilsCrossed, Pizza
} from 'lucide-react';

const iconMap = {
  'utensils': Utensils,
  'car': Car,
  'shirt': Shirt,
  'heart-pulse': HeartPulse,
  'book': Book,
  'music': Music,
  'paw-print': PawPrint,
  'book-open': BookOpen,
  'circle': Circle,
  'circle-dollar-sign': CircleDollarSign,
  'shopping-bag': ShoppingBag,
  'home': Home,
  'plane': Plane,
  'coffee': Coffee,
  'gift': Gift,
  'tag': Tag,
  'zap': Zap,
  'wifi': Wifi,
  'smartphone': Smartphone,
  'graduation-cap': GraduationCap,
  'dumbbell': Dumbbell,
  'bus': Bus,
  'bike': Bike,
  'train': Train,
  'utensils-crossed': UtensilsCrossed,
  'pizza': Pizza,
};

export const getCategoryIcon = (iconName, size = 14, color = '#fff') => {
  const IconComponent = iconMap[iconName] || Tag;
  return <IconComponent size={size} color={color} />;
};
