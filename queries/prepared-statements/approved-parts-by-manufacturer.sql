PREPARE approved_parts_by_manufacturer AS
SELECT
    p.id,
    p.part_number,
    p.description,
    c.family,
    c.subcategory,
    p.owner,
    p.review_date
FROM parts p
JOIN manufacturers m ON p.manufacturer_id = m.id
JOIN categories c ON p.category_id = c.id
WHERE m.name = $1
  AND p.status = 'approved'
ORDER BY c.family, c.subcategory, p.part_number;
