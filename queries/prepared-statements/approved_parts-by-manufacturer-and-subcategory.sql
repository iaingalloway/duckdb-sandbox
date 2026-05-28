PREPARE approved_parts_by_manufacturer_and_subcategory AS
SELECT
    p.id,
    p.part_number,
    p.description,
    p.owner,
    p.review_date
FROM parts p
JOIN manufacturers m ON p.manufacturer_id = m.id
JOIN categories c ON p.category_id = c.id
WHERE m.name = $1
  AND c.subcategory = $2
  AND p.status = 'approved'
ORDER BY p.part_number;
