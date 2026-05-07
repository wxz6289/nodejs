db = db.getSiblingDB("admin");

db.createUser({
  user: "king",
  pwd: "king123",
  roles: ["root"],
});
