// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

use ("chrome-burger-db")

db.orders.find({"staff.first_name" : "Jane","staff.last_name" : "Doe"},{"order_date":1 ,"total_price" : 1,"_id":0})
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. From question , it need to query "order" collection and "Jane Doe" field but show only order date and total price(delete id)
// 2. In query section, it need to query in object. so, it need to use staff.first_name and staff.last_name.
// 3. In projection section , Show item need to set up value to 1 but delete is 0
// 4. combine 2 and 3. 
