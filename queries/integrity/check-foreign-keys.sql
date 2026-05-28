.output /dev/null

SELECT error(count(*) || ' part(s) have a category_id that does not exist in categories')
FROM parts p
LEFT JOIN categories c ON p.category_id = c.id
WHERE c.id IS NULL
HAVING count(*) > 0;

SELECT error(count(*) || ' part(s) have a manufacturer_id that does not exist in manufacturers')
FROM parts p
LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
WHERE m.id IS NULL
HAVING count(*) > 0;

SELECT error(count(*) || ' part(s) have a superseded_by that does not reference a known part')
FROM parts p
LEFT JOIN parts replacement ON p.superseded_by = replacement.id
WHERE p.superseded_by IS NOT NULL
  AND replacement.id IS NULL
HAVING count(*) > 0;

.output
.print Referential integrity: ok
