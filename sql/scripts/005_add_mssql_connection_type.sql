-- 005_add_mssql_connection_type.sql
-- Adds 'mssql' to the 'connection_type' ENUM of the 'database_connections' table

USE mcp_project_context;

ALTER TABLE `database_connections`
	MODIFY COLUMN `connection_type` ENUM('mysql', 'postgresql', 'mongodb', 'redis', 'mariadb', 'sqlite', 'mssql') NOT NULL COLLATE 'utf8mb4_unicode_ci';
