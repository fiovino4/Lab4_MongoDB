db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.createIndex({ name: 1 }));
printjson(db.restaurant.getIndexes());