-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

--SELECT staff.first_name, staff.last_name , orders.total_price FROM staff
--LEFT JOIN orders ON staff.staff_id = orders.staff_id

SELECT CONCAT(staff.first_name, ' ', staff.last_name) as Full_Name , count(orders.order_id) as total_order from staff
FULL OUTER JOIN orders ON staff.staff_id = orders.staff_id
GROUP BY staff.staff_id
ORDER BY total_order DESC

--SELECT count(order_id) as Total_order , order_id from orders
--GROUP BY order_id
--ORDER BY order_id DESC

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- 1. From question , first , i need to add last name with first name by using concat. and create to new column name "Full_Name"
-- 2. Then , it need to count the order by order id and create new name to total_order
-- 3. i join staff and orders table by FULL OUTER JOIN for easy to select the data, by using staff id. then group by staff id
-- 4. So, it is need to order by the count in descending order. So, using Order by total order descending.