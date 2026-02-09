db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.find().sort({ rating: -1 }).limit(3).toArray());