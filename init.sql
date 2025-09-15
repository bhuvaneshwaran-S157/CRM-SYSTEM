-- Initialize database with sample data
USE crm_db;

-- Insert sample users
INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES
('Admin User', 'admin@crm.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfBPdkKMsQBxU2m', 'ADMIN', NOW(), NOW()),
('Sales Rep', 'sales@crm.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfBPdkKMsQBxU2m', 'SALES_REP', NOW(), NOW()),
('Data Analyst', 'analyst@crm.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfBPdkKMsQBxU2m', 'ANALYST', NOW(), NOW());

-- Insert sample customers
INSERT INTO customers (name, email, phone, company, notes, created_at, updated_at) VALUES
('John Doe', 'john.doe@example.com', '+1-555-0101', 'Tech Corp', 'VIP customer, prefers email communication', NOW(), NOW()),
('Jane Smith', 'jane.smith@example.com', '+1-555-0102', 'Design Studio', 'Interested in premium packages', NOW(), NOW()),
('Bob Johnson', 'bob.johnson@example.com', '+1-555-0103', 'Marketing Inc', 'Regular customer, monthly check-ins', NOW(), NOW()),
('Alice Brown', 'alice.brown@example.com', '+1-555-0104', 'Startup LLC', 'New customer, needs onboarding', NOW(), NOW()),
('Charlie Wilson', 'charlie.wilson@example.com', '+1-555-0105', 'Enterprise Solutions', 'Large account, quarterly reviews', NOW(), NOW());

-- Insert sample interactions
INSERT INTO interactions (type, notes, interaction_date, customer_id, user_id) VALUES
('CALL', 'Initial consultation call. Discussed requirements and pricing.', NOW() - INTERVAL 1 DAY, 1, 2),
('EMAIL', 'Sent proposal and contract for review.', NOW() - INTERVAL 2 DAY, 1, 2),
('MEETING', 'In-person meeting to finalize contract details.', NOW() - INTERVAL 3 DAY, 2, 2),
('CALL', 'Follow-up call to address questions about implementation.', NOW() - INTERVAL 1 DAY, 3, 2),
('TICKET', 'Support ticket for technical issue resolution.', NOW() - INTERVAL 4 DAY, 4, 2);