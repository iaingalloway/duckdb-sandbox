PREPARE parts_due_for_review_this_month AS
SELECT
    p.id,
    p.part_number,
    c.subcategory,
    m.name AS manufacturer,
    p.review_date
FROM parts p
JOIN manufacturers m ON p.manufacturer_id = m.id
JOIN categories c ON p.category_id = c.id
WHERE p.status = 'approved'
  AND p.owner = $1
  AND STRFTIME(p.review_date::DATE, '%Y-%m') = STRFTIME(CURRENT_DATE, '%Y-%m')
ORDER BY p.review_date, c.family, c.subcategory;
