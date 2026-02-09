db = db.getSiblingDB("city_eatery");
db.restaurant.updateOne(
  { name: "B" },
  { $set: { cuisine: "Mexican", genre: "Fast casual" } }
);
printjson(db.restaurant.findOne({ name: "B" }));