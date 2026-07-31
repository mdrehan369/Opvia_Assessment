INSERT INTO assets (name, color)
SELECT 'Landing Page', '#3B82F6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Landing Page');

INSERT INTO assets (name, color)
SELECT 'Dashboard', '#8B5CF6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Dashboard');

INSERT INTO assets (name, color)
SELECT 'Hero Banner', '#F97316'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Hero Banner');

INSERT INTO assets (name, color)
SELECT 'Checkout Flow', '#10B981'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Checkout Flow');

INSERT INTO assets (name, color)
SELECT 'Mobile App', '#EF4444'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Mobile App');

INSERT INTO assets (name, color)
SELECT 'Pricing Page', '#3B82F6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Pricing Page');

INSERT INTO assets (name, color)
SELECT 'Analytics', '#8B5CF6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Analytics');

INSERT INTO assets (name, color)
SELECT 'Email Template', '#F97316'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Email Template');

INSERT INTO assets (name, color)
SELECT 'Social Banner', '#10B981'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Social Banner');

INSERT INTO assets (name, color)
SELECT 'Onboarding', '#EF4444'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Onboarding');


INSERT INTO assets (name, color)
SELECT 'Test Asset 1', '#3B82F6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Test Asset 1');

INSERT INTO assets (name, color)
SELECT 'Test Asset 2', '#8B5CF6'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Test Asset 2');

INSERT INTO assets (name, color)
SELECT 'Test Asset 3', '#F97316'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Test Asset 3');

INSERT INTO assets (name, color)
SELECT 'Test Asset 4', '#10B981'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Test Asset 4');

INSERT INTO assets (name, color)
SELECT 'Test Asset 5', '#EF4444'
WHERE NOT EXISTS (SELECT 1 FROM assets WHERE name = 'Test Asset 5');
