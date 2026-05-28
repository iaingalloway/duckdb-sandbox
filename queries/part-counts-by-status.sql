SELECT status, COUNT(*) AS count
FROM parts
GROUP BY status
ORDER BY list_position(['draft', 'approved', 'superseded', 'obsolete'], status);
