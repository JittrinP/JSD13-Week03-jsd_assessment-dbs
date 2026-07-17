// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.

use("chrome-burger-db");

db.orders.aggregate([
   {
    $group: {
      _id: "$staff",
      Total_order: { $sum: 1 },
    },
  },
  {
    $project: {
      Full_Name: { $concat: ["$_id.first_name", " ", "$_id.last_name"] },
      _id : 0 ,
      Total_order :1,
    },
  },
  {
    $sort : {Total_order : -1}
  }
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
// 1.first , i need to count order for staff data by using $group and select id is staff and sum every time by same staff id +1 
// 2.Then, i filter only name and total order from 1. and delete _id
// 3.but it is need to use full .so, i select to use concat and joint between first and last name.
