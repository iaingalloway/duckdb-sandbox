SELECT
    m.name AS manufacturer,
    COUNT(*) FILTER (WHERE p.status = 'approved')   AS approved,
    COUNT(*) FILTER (WHERE p.status = 'draft')      AS draft,
    COUNT(*) FILTER (WHERE p.status = 'superseded') AS superseded,
    COUNT(*) FILTER (WHERE p.status = 'obsolete')   AS obsolete,
    COUNT(*) AS total
FROM parts p
JOIN manufacturers m ON p.manufacturer_id = m.id
GROUP BY m.name
ORDER BY m.name;
