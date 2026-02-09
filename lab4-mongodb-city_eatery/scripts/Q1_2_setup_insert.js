db = db.getSiblingDB("city_eatery");
db.restaurant.insertMany([
  { name: "A", cuisine: "Italian",  genre: "Pizzeria",      rating: 4.2 },
  { name: "B", cuisine: "Chinese",  genre: "Fine Dining",   rating: 4.6 },
  { name: "C", cuisine: "Lebanese", genre: "Casual Dining", rating: 4.1 },
  { name: "D", cuisine: "Western",  genre: "Caffe",         rating: 4.7 },
  { name: "E", cuisine: "Indian",   genre: "Fast Food",     rating: 3.9 }
]);
print("Inserted restaurants into city_eatery.restaurant");