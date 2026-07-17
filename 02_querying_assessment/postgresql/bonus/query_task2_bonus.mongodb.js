// Task 2 Bonus: Kitchen Staff Contact List
// The manager has a last-minute change to the kitchen prep schedule and needs to notify
// all cooks as soon as possible. They need the full names of every staff member
// whose role is 'Cook' so they can be contacted directly.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the staff collection to find the first_name and last_name
// of all documents where the role is 'Cook'.

use("chrome-burger-db");

db.staff.aggregate([
  {
    $match: {
      role: "Cook",
    },
  },
  {
    $project: {
      _id: 0,
      first_name: 1,
      last_name: 1,
    },
  },
]);

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1.actually , this question can be use .find() or aggregate() but i would like to try .aggregate
// 2. the question need to do 2 thing ; first ,filter only role : "Cook" ,second show only first and last name , so we will use $ match and $project
// 3. for $match , it need to code like this {$match : {role : "Cook"}} and for $project , it need to show first_name and last_name : 1 (show) .but it is not enough because it is still have _id. So, i have to code _id:0 for delete _id.
