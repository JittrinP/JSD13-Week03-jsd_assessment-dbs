// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

use("chrome-burger-db");
db.orders.aggregate([
  {
    $group: {
      _id: null,
      total_revenue: { $sum: "$total_price" },
    }
  },
  {
    $project: {
      _id : 0
    }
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
// 1. from question , it need to sum all price in order collection to total_revenue. So, i will use $group and $sum for sum all of order (select all of it)
// 2. show data only total revenue. so, i will use $project and delete _id by _id:0
// 3. to use aggregate . it is need to get array [] and separate the stage by {}
// 4. for stage group , it need to select data for sum. so, it need all orders. i will use _id : null , and create new field name "total_revenue" , by $sum from total_price field.
// 5. for stage project , it have to show only total_revenue . from the result that don't have $project. it show _id also. that why i need to delete _id by using $project :{_id:0}
