db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.find().sort({ name: 1 }).toArray());