SHOW DATABASES;
USE military_resource_management_system;
SHOW TABLES;
INSERT INTO Users (user_id, username, password, role) VALUES
(1, 'admin1', 'admin@123', 'Administrator'),
(2, 'officer_john', 'john@321', 'Officer'),
(3, 'soldier_mike', 'mike@111', 'Soldier'),
(4, 'medic_sara', 'sara@999', 'Medic'),
(5, 'logistic_tom', 'tom@555', 'Logistics');
ALTER TABLE Users MODIFY user_id INT NOT NULL AUTO_INCREMENT;

INSERT INTO Users (user_id, username, password, role) VALUES
(6,'kiran','kiran@123','soldier');
DESCRIBE Users;
SELECT * FROM Users;
INSERT INTO Soldiers (soldier_id, `rank`, training_schedule, status, user_id) VALUES
(101, 'Sergeant', 'Morning', 'Active', 3),
(102, 'Corporal', 'Evening', 'Active', 3),
(103, 'Private', 'Afternoon', 'On Leave', 3),
(104, 'Lieutenant', 'Morning', 'Active', 2),
(105, 'Captain', 'Evening', 'Active', 2);
DESCRIBE Soldiers;
SELECT * FROM Soldiers;
SHOW CREATE TABLE Resource_Allocation;
SHOW CREATE TABLE Resources;
DESCRIBE Resources;
DESCRIBE Resources;
ALTER TABLE Resources
DROP FOREIGN KEY resources_ibfk_1;
ALTER TABLE Resource_Allocation
ADD COLUMN soldier_id INT NOT NULL;
DESCRIBE Resource_Allocation;
ALTER TABLE Resource_Allocation
ADD CONSTRAINT fk_soldier
FOREIGN KEY (soldier_id) REFERENCES Soldiers(soldier_id);

INSERT INTO Resources (resource_id, quantity, res_name, `condition`) VALUES
(201, 100, 'Rifle', 'Good'),
(202, 50, 'Night Vision Goggles', 'Excellent'),
(203, 20, 'First Aid Kit', 'Good'),
(204, 50, 'Radio Set', 'Fair'),
(205, 100, 'Ammunition Pack', 'Good');

SELECT * FROM Resources;

INSERT INTO Mission (mission_id, objective, title, start_date, end_date, status, location, user_id) VALUES
(301, 'Secure northern base', 'Operation Northern Shield', '2025-01-05', '2025-01-10', 'Completed', 'Ladakh', 2),
(302, 'Rescue captured soldiers', 'Operation Dawn', '2025-02-12', '2025-02-18', 'Active', 'Jammu', 2),
(303, 'Medical supply drop', 'Lifeline Mission', '2025-03-01', '2025-03-05', 'Planned', 'Manali', 4),
(304, 'Equipment maintenance', 'Operation Iron Care', '2025-03-10', '2025-03-12', 'Completed', 'Delhi', 5),
(305, 'Training exercise', 'Operation Eagle Eye', '2025-04-01', '2025-04-03', 'Active', 'Pune', 2);

SELECT * FROM Mission;

INSERT INTO Medical_Record (record_id, health_status, recommendation, checkup_date, soldier_id, user_id) VALUES
(401, 'Fit', 'No issues', '2025-01-02', 101, 4),
(402, 'Minor Injury', 'Rest 3 days', '2025-01-15', 102, 4),
(403, 'Fit', 'Continue training', '2025-02-10', 103, 4),
(404, 'Recovered', 'Light duty only', '2025-02-25', 104, 4),
(405, 'Fit', 'Ready for mission', '2025-03-12', 105, 4);

SELECT * FROM Medical_Record;

INSERT INTO Resource_Allocation (allocation_id, soldier_id, resource_id, type, allocated_quantity, return_status) VALUES
(1, 101, 201, 'Mission', 2, 'Not Returned'),   
(2, 102, 202, 'Training', 1, 'Returned'),      
(3, 103, 203, 'Mission', 3, 'Not Returned'),  
(4, 104, 204, 'Mission', 1, 'Not Returned'),   
(5, 105, 205, 'Mission', 5, 'Not Returned');  

DESCRIBE Resource_Allocation;
SELECT * FROM Resource_Allocation;

INSERT INTO Mission_Assignment (assignment_id, role_in_mission, status_update) VALUES
(601, 'Team Lead', 'Completed'),
(602, 'Scout', 'In Progress'),
(603, 'Medic', 'Planned'),
(604, 'Engineer', 'Completed'),
(605, 'Support', 'Active');

SELECT * FROM Mission_Assignment ;

INSERT INTO Report (report_id, report_type, description, date_submitted, mission_id) VALUES
(701, 'Completion', 'Mission success, minor damages', '2025-01-12', 301),
(702, 'Progress', 'Rescue phase 1 ongoing', '2025-02-15', 302),
(703, 'Preparation', 'Medical kits loaded', '2025-03-02', 303),
(704, 'Maintenance', 'All vehicles serviced', '2025-03-12', 304),
(705, 'Training Log', 'Initial exercise complete', '2025-04-04', 305);

SELECT * FROM Report;


INSERT INTO User_On_Mission (mission_id, resource_id, soldier_id) VALUES
(301, 201, 101),
(302, 205, 102),
(303, 203, 104),
(304, 204, 105),
(305, 202, 103);

SELECT * FROM User_On_Mission;

INSERT INTO Users_Maintains (user_id, username, pass, role, report_id, report_type, description, date_submitted) VALUES
(2, 'officer_john', 'john@321', 'Officer', 701, 'Completion', 'Mission success, minor damages', '2025-01-12'),
(2, 'officer_john', 'john@321', 'Officer', 702, 'Progress', 'Rescue 1 ongoing', '2025-02-15'),
(4, 'medic_sara', 'sara@999', 'Medic', 703, 'Preparation', 'Medice phasal kits loaded', '2025-03-02'),
(5, 'logistic_tom', 'tom@555', 'Logistics', 704, 'Maintenance', 'All vehicles serviced', '2025-03-12'),
(2, 'officer_john', 'john@321', 'Officer', 705, 'Training Log', 'Initial exercise complete', '2025-04-04');

SELECT * FROM Users_Maintains ;

INSERT INTO Soldier_Mission_Assignment (assignment_id, role_in_mission, status_update, soldier_id, training_schedule, `rank`, status) VALUES
(601, 'Team Lead', 'Completed', 101, 'Morning', 'Sergeant', 'Active'),
(602, 'Scout', 'In Progress', 102, 'Evening', 'Corporal', 'Active'),
(603, 'Medic', 'Planned', 103, 'Afternoon', 'Private', 'On Leave'),
(604, 'Engineer', 'Completed', 104, 'Morning', 'Lieutenant', 'Active'),
(605, 'Support', 'Active', 105, 'Evening', 'Captain', 'Active');

SELECT * FROM Soldier_Mission_Assignment;

INSERT INTO Allocates (allocation_id, type, allocated_quantity, return_status, mission_id, objective, title, start_date, end_date, status, location) VALUES
(1, 'Weapon', 5, 'Returned', 301, 'Secure northern base', 'Operation Northern Shield', '2025-01-05', '2025-01-10', 'Completed', 'Ladakh'),
(2, 'Medical', 10, 'Pending', 303, 'Medical supply drop', 'Lifeline Mission', '2025-03-01', '2025-03-05', 'Planned', 'Manali'),
(3, 'Communication', 2, 'Returned', 304, 'Equipment maintenance', 'Operation Iron Care', '2025-03-10', '2025-03-12', 'Completed', 'Delhi'),
(4, 'Ammunition', 20, 'Pending', 302, 'Rescue captured soldiers', 'Operation Dawn', '2025-02-12', '2025-02-18', 'Active', 'Jammu'),
(5, 'Gadget', 3, 'Returned', 305, 'Training exercise', 'Operation Eagle Eye', '2025-04-01', '2025-04-03', 'Active', 'Pune');

SELECT * FROM Allocates;

INSERT INTO User_Contact (user_id, contact_info) VALUES
(1, '+91-9876543210'),
(2, '+91-9123456789'),
(3, '+91-9345678901'),
(4, '+91-9234567890'),
(1, '+91-6236589800'),
(5, '+91-9988776655');

SELECT * FROM User_Contact;
DESCRIBE Resources;
DESCRIBE Resource_Allocation;

DELIMITER //
CREATE FUNCTION Get_Available_Qty(r_resource_id INT)
RETURNS INT
DETERMINISTIC
BEGIN
	DECLARE total_qty INT DEFAULT 0; 
    DECLARE allocated_qty INT DEFAULT 0;
    DECLARE available_qty INT DEFAULT 0;
    
    SELECT quantity INTO total_qty
    FROM Resources
    WHERE resource_id=r_resource_id;
    
    SELECT IFNULL(SUM(allocated_quantity),0) INTO allocated_qty
    FROM Resource_Allocation
    WHERE resource_id= r_resource_id;
    
    SET available_qty = total_qty - allocated_qty;
    RETURN available_qty;
END //
DELIMITER ;
SELECT Get_Available_Qty(202) AS Available_Riflies;

SELECT resource_id, COUNT(*) 
FROM Resources 
GROUP BY resource_id 
HAVING COUNT(*) > 1;
SELECT * FROM resources;
SELECT * FROM Resource_Allocation;
DELIMITER $$

CREATE PROCEDURE Alloc_Resource(
	IN p_allocation_id INT,
	IN p_resource_id INT,
    IN p_allocated_quantity INT,
    IN P_soldier_id INT,
    IN p_type VARCHAR(100)
)
BEGIN 
	DECLARE r_available INT;
    
    SELECT quantity INTO r_available
    FROM resources
    WHERE resource_id=p_resource_id;
    
    IF r_available >= p_allocated_quantity THEN
		INSERT INTO resource_allocation(allocation_id, resource_id, soldier_id, type, allocated_quantity, return_status)
        VALUES (p_allocation_id, p_resource_id, p_soldier_id, p_type, p_allocated_quantity, 'Not Returned');
		UPDATE resources
        SET quantity=quantity - p_allocated_quantity
        WHERE resource_id=p_resource_id;
        SELECT 'Resource allocated successfully' AS message;
    ELSE
        SELECT 'Not enough quantity available' AS message;
    END IF;
END $$

DELIMITER ;
CALL Alloc_Resource(8, 204, 41, 105, 'Mission_Evening'); 
DROP PROCEDURE AllocatedResources;

SELECT * FROM resource_allocation;   

// procedure 2

DELIMITER $$
CREATE PROCEDURE Return_Resource(
	IN p_allocation_id INT ,
    IN P_return_qty int
)
BEGIN
	DECLARE r_resource_id INT;
    DECLARE r_current_status VARCHAR(50);
    
    SELECT resource_id, return_status INTO r_resource_id, r_current_status
    FROM resource_allocation
    WHERE allocation_id=p_allocation_id;
    
    IF r_current_status='Returned' THEN
		SELECT 'Resource alreday returned' AS message;
    else
		UPDATE resource_allocation
        SET return_status='Returned'
        WHERE allocation_id=p_allocation_id;
        
        UPDATE resources
        SET quantity= quantity + p_return_qty
        WHERE resource_id = r_resource_id;
        
        SELECT ' Resource returned successfully' AS message;
	END IF;
END $$
DELIMITER ;  

CALL Return_Resource(8, 41);   
DESCRIBE User_Contact;

DELIMITER //

CREATE TRIGGER trgg_health_alert
AFTER INSERT ON Medical_Record
FOR EACH ROW
BEGIN
  DECLARE next_report_id INT;
  
  -- Get the next available report_id manually
  SELECT IFNULL(MAX(report_id), 0) + 1 INTO next_report_id FROM Report;
  
  IF NEW.health_status = 'Critical' THEN
    INSERT INTO Report (report_id, report_type, description, date_submitted, mission_id)
    VALUES (
      next_report_id,
      'Alert',
      CONCAT('Soldier ', NEW.soldier_id, ' marked as Critical Health'),
      NOW(),
      NULL
    );
  END IF;
END //

DELIMITER ;

INSERT INTO Medical_Record(record_id,health_status,recommendation,checkup_date,soldier_id,user_id)     
VALUES(50,'Critical','Immediate evaluation', CURDATE(),104,4);  
 
 SELECT * FROM Report ORDER BY report_id DESC;
 
 DELETE FROM Report WHERE report_id=706;
 
 
 DROP TRIGGER IF EXISTS trg_health_alert;
 
DELIMITER //
CREATE TRIGGER trg_low_resource_alert
AFTER UPDATE ON Resources
FOR EACH ROW
BEGIN
  DECLARE next_report_id INT;
  
  -- Get next available report_id manually
  SELECT IFNULL(MAX(report_id), 0) + 1 INTO next_report_id FROM Report;
  
  IF NEW.quantity < 10 THEN
    INSERT INTO Report (report_id, report_type, description, date_submitted, mission_id)
    VALUES (
      next_report_id,
      'Resource Alert',
      CONCAT('Resource ', NEW.res_name, ' running low (Quantity: ', NEW.quantity, ')'),
      NOW(),
      NULL
    );
  END IF;
END //
DELIMITER ;

SELECT * FROM users;
SELECT * FROM Resource_Allocation;
 SELECT * FROM report;
 SELECT * FROM soldiers;
 SELECT * FROM medical_record;
 select * FROM allocates;
select * FROM mission;
select * FROM mission_assignment;
select * FROM user_on_mission;
select * FROM soldier_mission_assignment;

ALTER TABLE Report
ADD COLUMN is_read BOOLEAN DEFAULT 0;
    
 