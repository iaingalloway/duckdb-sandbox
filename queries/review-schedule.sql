SELECT
    STRFTIME(review_date::DATE, '%Y-%m') AS review_month,
    COUNT(*) AS parts_due,
    STRING_AGG(DISTINCT owner, ', ' ORDER BY owner) AS owners
FROM parts
WHERE status = 'approved'
  AND review_date::DATE >= CURRENT_DATE
GROUP BY review_month
ORDER BY review_month
LIMIT 12;
