db = db.getSiblingDB("city_eatery");
printjson(
  db.restaurant.aggregate([
    { $group: { _id: null, avgRating: { $avg: "$rating" } } },
    { $project: { _id: 0, avgRating: 1 } }
  ]).toArray()
);