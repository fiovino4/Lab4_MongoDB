db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.find().toArray());