export interface WatchItem {
  id: string;
  name: string;
  sources: string[];
  query_terms: string[];
  limit_eur: number | null;
  last_price?: number;
  last_checked?: string;
  status: "active" | "paused";
}

export interface Alert {
  id: number;
  item_id: string;
  item_name: string;
  price: number;
  currency: string;
  source: string;
  timestamp: string;
  url: string;
}

export const MOCK_WATCHES: WatchItem[] = [
  { 
    id: "charizard_v_154", 
    name: "Charizard V #154", 
    sources: ["ebay", "cardmarket", "mercari", "zenmarket"], 
    query_terms: ["Charizard V 154"], 
    limit_eur: 150,
    last_price: 145.50,
    last_checked: "2 mins ago",
    status: "active"
  },
  { 
    id: "charizard_ex_234", 
    name: "Charizard EX #234", 
    sources: ["ebay", "cardmarket", "mercari"], 
    query_terms: ["Charizard EX 234"], 
    limit_eur: 80,
    last_price: 85.00,
    last_checked: "5 mins ago",
    status: "active"
  },
  { 
    id: "pikachu_greyhat_85", 
    name: "Pikachu (Grey Hat) #85", 
    sources: ["ebay", "mercari", "zenmarket"], 
    query_terms: ["Pikachu grey hat 85"], 
    limit_eur: 200,
    last_price: 195.00,
    last_checked: "10 mins ago",
    status: "active"
  },
  { 
    id: "mew_ex_53", 
    name: "Mew EX #53", 
    sources: ["cardmarket", "zenmarket"], 
    query_terms: ["Mew EX 53"], 
    limit_eur: 45,
    last_price: 42.20,
    last_checked: "15 mins ago",
    status: "paused"
  },
  { 
    id: "armored_mewtwo_sm228", 
    name: "Armored Mewtwo SM228", 
    sources: ["ebay", "cardmarket"], 
    query_terms: ["Armored Mewtwo SM228"], 
    limit_eur: 90,
    last_price: 92.50,
    last_checked: "20 mins ago",
    status: "active"
  },
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: 1,
    item_id: "charizard_v_154",
    item_name: "Charizard V #154",
    price: 135.00,
    currency: "EUR",
    source: "cardmarket",
    timestamp: "2023-10-27T10:30:00",
    url: "#"
  },
  {
    id: 2,
    item_id: "pikachu_greyhat_85",
    item_name: "Pikachu (Grey Hat) #85",
    price: 180.00,
    currency: "EUR",
    source: "mercari",
    timestamp: "2023-10-27T09:15:00",
    url: "#"
  },
  {
    id: 3,
    item_id: "mew_ex_53",
    item_name: "Mew EX #53",
    price: 38.50,
    currency: "EUR",
    source: "ebay",
    timestamp: "2023-10-26T18:45:00",
    url: "#"
  },
];

export const PRICE_HISTORY_DATA = [
  { time: "00:00", price: 155 },
  { time: "04:00", price: 152 },
  { time: "08:00", price: 148 },
  { time: "12:00", price: 145 },
  { time: "16:00", price: 146 },
  { time: "20:00", price: 142 },
  { time: "24:00", price: 145 },
];
