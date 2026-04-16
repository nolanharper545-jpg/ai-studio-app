export type ViewState = 'dashboard' | 'members' | 'tour' | 'music' | 'media' | 'fans' | 'merch' | 'admin' | 'support';

export interface Song {
  id: string; title: string; album: string; duration: string; plays: number; audioUrl: string;
}

export interface TourDate {
  id: string; date: string; city: string; venue: string;
  status: 'Upcoming' | 'Completed' | 'Sold Out';
  ticketsSold: number; capacity: number;
}

export interface Member {
  id: string; name: string; role: string; bio: string;
  status: 'Available' | 'Busy' | 'On Break';
  image: string;
}

export interface Product {
  id: string; name: string; price: number;
  category: 'Clothing' | 'Vinyl' | 'Accessories' | 'Caps' | 'Shirts' | 'Hoodies' | 'Mugs' | 'Custom Lighter';
  image: string;
}

export interface CartItem extends Product { quantity: number; }

export interface ChartData { name: string; value: number; }