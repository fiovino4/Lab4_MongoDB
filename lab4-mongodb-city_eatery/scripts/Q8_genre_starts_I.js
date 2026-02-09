db = db.getSiblingDB("city_eatery");
printjson(db.restaurant.find({ genre: { $regex: /^I/, $options: "i" } }).toArray());