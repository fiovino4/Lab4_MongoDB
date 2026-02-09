db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.findOne({ name: "B" }));