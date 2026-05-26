// ASuit ERP - Comprehensive Mock Data

export const employees = [
  { id: 1, code: 'EMP001', firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh@asuit.com', department: 'Engineering', designation: 'Senior Developer', status: 'Active', joiningDate: '2023-01-15', phone: '+91 9876543210', manager: 'Amit Sharma' },
  { id: 2, code: 'EMP002', firstName: 'Priya', lastName: 'Sharma', email: 'priya@asuit.com', department: 'HR', designation: 'HR Manager', status: 'Active', joiningDate: '2022-06-01', phone: '+91 9876543211', manager: 'Vikram Patel' },
  { id: 3, code: 'EMP003', firstName: 'Amit', lastName: 'Sharma', email: 'amit@asuit.com', department: 'Engineering', designation: 'Tech Lead', status: 'Active', joiningDate: '2021-03-20', phone: '+91 9876543212', manager: 'Vikram Patel' },
  { id: 4, code: 'EMP004', firstName: 'Sneha', lastName: 'Patil', email: 'sneha@asuit.com', department: 'Sales', designation: 'Sales Executive', status: 'Active', joiningDate: '2023-08-10', phone: '+91 9876543213', manager: 'Rahul Desai' },
  { id: 5, code: 'EMP005', firstName: 'Vikram', lastName: 'Patel', email: 'vikram@asuit.com', department: 'Management', designation: 'CEO', status: 'Active', joiningDate: '2020-01-01', phone: '+91 9876543214', manager: '-' },
  { id: 6, code: 'EMP006', firstName: 'Anita', lastName: 'Desai', email: 'anita@asuit.com', department: 'Finance', designation: 'CFO', status: 'Active', joiningDate: '2020-06-15', phone: '+91 9876543215', manager: 'Vikram Patel' },
  { id: 7, code: 'EMP007', firstName: 'Rahul', lastName: 'Desai', email: 'rahul@asuit.com', department: 'Sales', designation: 'Sales Manager', status: 'Active', joiningDate: '2022-01-10', phone: '+91 9876543216', manager: 'Vikram Patel' },
  { id: 8, code: 'EMP008', firstName: 'Meera', lastName: 'Joshi', email: 'meera@asuit.com', department: 'Engineering', designation: 'Frontend Developer', status: 'On Leave', joiningDate: '2023-04-05', phone: '+91 9876543217', manager: 'Amit Sharma' },
  { id: 9, code: 'EMP009', firstName: 'Karan', lastName: 'Singh', email: 'karan@asuit.com', department: 'Engineering', designation: 'Backend Developer', status: 'Active', joiningDate: '2023-09-01', phone: '+91 9876543218', manager: 'Amit Sharma' },
  { id: 10, code: 'EMP010', firstName: 'Deepa', lastName: 'Nair', email: 'deepa@asuit.com', department: 'Support', designation: 'Support Lead', status: 'Active', joiningDate: '2022-11-20', phone: '+91 9876543219', manager: 'Vikram Patel' },
  { id: 11, code: 'EMP011', firstName: 'Suresh', lastName: 'Menon', email: 'suresh@asuit.com', department: 'Engineering', designation: 'DevOps Engineer', status: 'Notice Period', joiningDate: '2022-03-15', phone: '+91 9876543220', manager: 'Amit Sharma' },
  { id: 12, code: 'EMP012', firstName: 'Lakshmi', lastName: 'Iyer', email: 'lakshmi@asuit.com', department: 'Finance', designation: 'Accountant', status: 'Active', joiningDate: '2023-02-01', phone: '+91 9876543221', manager: 'Anita Desai' },
];

export const jobOpenings = [
  { id: 1, title: 'React Developer', department: 'Engineering', status: 'Published', postedDate: '2024-01-10', applicants: 45, experience: '3-5 yrs' },
  { id: 2, title: 'Sales Manager', department: 'Sales', status: 'Published', postedDate: '2024-01-15', applicants: 23, experience: '5-8 yrs' },
  { id: 3, title: 'HR Executive', department: 'HR', status: 'Draft', postedDate: '-', applicants: 0, experience: '2-4 yrs' },
  { id: 4, title: 'DevOps Engineer', department: 'Engineering', status: 'Published', postedDate: '2024-01-20', applicants: 18, experience: '4-6 yrs' },
  { id: 5, title: 'Product Manager', department: 'Product', status: 'Closed', postedDate: '2023-12-01', applicants: 67, experience: '6-10 yrs' },
];

export const candidates = [
  { id: 1, name: 'Arjun Reddy', email: 'arjun@email.com', position: 'React Developer', stage: 'Technical Interview', source: 'LinkedIn', rating: 4.2, appliedDate: '2024-01-12' },
  { id: 2, name: 'Kavitha Rao', email: 'kavitha@email.com', position: 'React Developer', stage: 'Screening', source: 'Website', rating: 3.8, appliedDate: '2024-01-14' },
  { id: 3, name: 'Nikhil Verma', email: 'nikhil@email.com', position: 'Sales Manager', stage: 'HR Interview', source: 'Referral', rating: 4.5, appliedDate: '2024-01-16' },
  { id: 4, name: 'Pooja Gupta', email: 'pooja@email.com', position: 'DevOps Engineer', stage: 'Offer', source: 'Agency', rating: 4.7, appliedDate: '2024-01-18' },
  { id: 5, name: 'Sanjay Pillai', email: 'sanjay@email.com', position: 'React Developer', stage: 'Hired', source: 'LinkedIn', rating: 4.6, appliedDate: '2024-01-11' },
];

export const leads = [
  { id: 1, name: 'Acme Corp', contact: 'John Smith', email: 'john@acme.com', source: 'Website', status: 'New', expectedValue: 50000, probability: 20, owner: 'Sneha Patil', createdDate: '2024-01-20' },
  { id: 2, name: 'TechStart Inc', contact: 'Sarah Johnson', email: 'sarah@techstart.com', source: 'Referral', status: 'Qualified', expectedValue: 120000, probability: 50, owner: 'Rahul Desai', createdDate: '2024-01-18' },
  { id: 3, name: 'Global Systems', contact: 'Mike Chen', email: 'mike@global.com', source: 'Cold Call', status: 'Proposal', expectedValue: 200000, probability: 70, owner: 'Sneha Patil', createdDate: '2024-01-15' },
  { id: 4, name: 'DataFlow Ltd', contact: 'Emily Brown', email: 'emily@dataflow.com', source: 'LinkedIn', status: 'Negotiation', expectedValue: 350000, probability: 85, owner: 'Rahul Desai', createdDate: '2024-01-10' },
  { id: 5, name: 'CloudNine Solutions', contact: 'David Wilson', email: 'david@cloudnine.com', source: 'Event', status: 'Won', expectedValue: 180000, probability: 100, owner: 'Sneha Patil', createdDate: '2024-01-05' },
  { id: 6, name: 'NexGen Tech', contact: 'Lisa Park', email: 'lisa@nexgen.com', source: 'Advertisement', status: 'Contacted', expectedValue: 75000, probability: 30, owner: 'Rahul Desai', createdDate: '2024-01-22' },
];

export const customers = [
  { id: 1, code: 'CUS001', name: 'CloudNine Solutions', contact: 'David Wilson', email: 'david@cloudnine.com', type: 'Company', outstanding: 45000, creditLimit: 500000, status: 'Active' },
  { id: 2, code: 'CUS002', name: 'MegaCorp Industries', contact: 'Robert Taylor', email: 'robert@megacorp.com', type: 'Company', outstanding: 120000, creditLimit: 1000000, status: 'Active' },
  { id: 3, code: 'CUS003', name: 'SmallBiz LLC', contact: 'Jennifer Adams', email: 'jennifer@smallbiz.com', type: 'Company', outstanding: 15000, creditLimit: 200000, status: 'Active' },
  { id: 4, code: 'CUS004', name: 'Enterprise Global', contact: 'Thomas Lee', email: 'thomas@enterprise.com', type: 'Company', outstanding: 0, creditLimit: 2000000, status: 'On Hold' },
  { id: 5, code: 'CUS005', name: 'John Doe', contact: 'John Doe', email: 'john.doe@email.com', type: 'Individual', outstanding: 5000, creditLimit: 50000, status: 'Active' },
];

export const salesOrders = [
  { id: 'SO-001', customer: 'CloudNine Solutions', date: '2024-01-20', amount: 180000, status: 'Completed', items: 5, deliveryDate: '2024-02-01' },
  { id: 'SO-002', customer: 'MegaCorp Industries', date: '2024-01-22', amount: 450000, status: 'Approved', items: 12, deliveryDate: '2024-02-15' },
  { id: 'SO-003', customer: 'SmallBiz LLC', date: '2024-01-23', amount: 35000, status: 'Pending Approval', items: 3, deliveryDate: '2024-02-05' },
  { id: 'SO-004', customer: 'Enterprise Global', date: '2024-01-24', amount: 920000, status: 'Draft', items: 20, deliveryDate: '2024-03-01' },
  { id: 'SO-005', customer: 'CloudNine Solutions', date: '2024-01-25', amount: 67000, status: 'Partially Delivered', items: 4, deliveryDate: '2024-02-10' },
];

export const purchaseOrders = [
  { id: 'PO-001', supplier: 'Office Supplies Co', date: '2024-01-18', amount: 25000, status: 'Completed', items: 8, expectedDelivery: '2024-01-25' },
  { id: 'PO-002', supplier: 'Tech Hardware Ltd', date: '2024-01-20', amount: 350000, status: 'Approved', items: 15, expectedDelivery: '2024-02-10' },
  { id: 'PO-003', supplier: 'Cloud Services Inc', date: '2024-01-22', amount: 120000, status: 'Pending Approval', items: 3, expectedDelivery: '2024-02-01' },
  { id: 'PO-004', supplier: 'Furniture World', date: '2024-01-24', amount: 85000, status: 'Draft', items: 6, expectedDelivery: '2024-02-20' },
];

export const suppliers = [
  { id: 1, code: 'SUP001', name: 'Office Supplies Co', contact: 'Ramesh Gupta', email: 'ramesh@officesupply.com', outstanding: 25000, creditLimit: 500000, status: 'Active' },
  { id: 2, code: 'SUP002', name: 'Tech Hardware Ltd', contact: 'Sunita Patel', email: 'sunita@techhardware.com', outstanding: 350000, creditLimit: 1000000, status: 'Active' },
  { id: 3, code: 'SUP003', name: 'Cloud Services Inc', contact: 'Arun Mehta', email: 'arun@cloudservices.com', outstanding: 120000, creditLimit: 500000, status: 'Active' },
  { id: 4, code: 'SUP004', name: 'Furniture World', contact: 'Kiran Shah', email: 'kiran@furnitureworld.com', outstanding: 0, creditLimit: 300000, status: 'Active' },
];

export const stockItems = [
  { id: 1, code: 'ITM001', name: 'Laptop - Dell XPS 15', group: 'Electronics', warehouse: 'Main Warehouse', qty: 45, rate: 85000, value: 3825000, reorderLevel: 10, status: 'Active' },
  { id: 2, code: 'ITM002', name: 'Wireless Mouse', group: 'Accessories', warehouse: 'Main Warehouse', qty: 150, rate: 1200, value: 180000, reorderLevel: 50, status: 'Active' },
  { id: 3, code: 'ITM003', name: 'Standing Desk', group: 'Furniture', warehouse: 'Warehouse B', qty: 8, rate: 25000, value: 200000, reorderLevel: 10, status: 'Active' },
  { id: 4, code: 'ITM004', name: 'Monitor 27" 4K', group: 'Electronics', warehouse: 'Main Warehouse', qty: 32, rate: 35000, value: 1120000, reorderLevel: 15, status: 'Active' },
  { id: 5, code: 'ITM005', name: 'Printer Paper (Ream)', group: 'Office Supplies', warehouse: 'Warehouse B', qty: 500, rate: 350, value: 175000, reorderLevel: 100, status: 'Active' },
  { id: 6, code: 'ITM006', name: 'USB-C Hub', group: 'Accessories', warehouse: 'Main Warehouse', qty: 3, rate: 4500, value: 13500, reorderLevel: 20, status: 'Active' },
];

export const chartOfAccounts = [
  { id: 1, code: '1000', name: 'Assets', type: 'Asset', isGroup: true, balance: 15000000, parent: null },
  { id: 2, code: '1100', name: 'Current Assets', type: 'Asset', isGroup: true, balance: 8500000, parent: 1 },
  { id: 3, code: '1110', name: 'Cash', type: 'Asset', isGroup: false, balance: 2500000, parent: 2 },
  { id: 4, code: '1120', name: 'Bank Account', type: 'Asset', isGroup: false, balance: 5000000, parent: 2 },
  { id: 5, code: '1130', name: 'Accounts Receivable', type: 'Asset', isGroup: false, balance: 1000000, parent: 2 },
  { id: 6, code: '1200', name: 'Fixed Assets', type: 'Asset', isGroup: true, balance: 6500000, parent: 1 },
  { id: 7, code: '2000', name: 'Liabilities', type: 'Liability', isGroup: true, balance: 4500000, parent: null },
  { id: 8, code: '2100', name: 'Accounts Payable', type: 'Liability', isGroup: false, balance: 1500000, parent: 7 },
  { id: 9, code: '2200', name: 'Tax Payable', type: 'Liability', isGroup: false, balance: 800000, parent: 7 },
  { id: 10, code: '3000', name: 'Equity', type: 'Equity', isGroup: true, balance: 8000000, parent: null },
  { id: 11, code: '4000', name: 'Income', type: 'Income', isGroup: true, balance: 12000000, parent: null },
  { id: 12, code: '4100', name: 'Sales Revenue', type: 'Income', isGroup: false, balance: 10500000, parent: 11 },
  { id: 13, code: '4200', name: 'Service Income', type: 'Income', isGroup: false, balance: 1500000, parent: 11 },
  { id: 14, code: '5000', name: 'Expenses', type: 'Expense', isGroup: true, balance: 7500000, parent: null },
  { id: 15, code: '5100', name: 'Salary Expense', type: 'Expense', isGroup: false, balance: 4500000, parent: 14 },
  { id: 16, code: '5200', name: 'Rent Expense', type: 'Expense', isGroup: false, balance: 600000, parent: 14 },
  { id: 17, code: '5300', name: 'Office Supplies', type: 'Expense', isGroup: false, balance: 250000, parent: 14 },
];

export const supportTickets = [
  { id: 'TKT-001', subject: 'Cannot access dashboard after update', customer: 'CloudNine Solutions', priority: 'Urgent', status: 'In Progress', assignedTo: 'Deepa Nair', slaDeadline: '2024-01-26 14:00', createdDate: '2024-01-25' },
  { id: 'TKT-002', subject: 'Invoice PDF not generating correctly', customer: 'MegaCorp Industries', priority: 'High', status: 'Open', assignedTo: '-', slaDeadline: '2024-01-27 10:00', createdDate: '2024-01-25' },
  { id: 'TKT-003', subject: 'Request for additional user licenses', customer: 'SmallBiz LLC', priority: 'Medium', status: 'Waiting on Customer', assignedTo: 'Deepa Nair', slaDeadline: '2024-01-30 18:00', createdDate: '2024-01-23' },
  { id: 'TKT-004', subject: 'Data export feature not working', customer: 'Enterprise Global', priority: 'High', status: 'Assigned', assignedTo: 'Rajesh Kumar', slaDeadline: '2024-01-27 16:00', createdDate: '2024-01-24' },
  { id: 'TKT-005', subject: 'How to configure tax rates?', customer: 'John Doe', priority: 'Low', status: 'Resolved', assignedTo: 'Deepa Nair', slaDeadline: '2024-02-01 18:00', createdDate: '2024-01-20' },
  { id: 'TKT-006', subject: 'Mobile app crashing on login', customer: 'CloudNine Solutions', priority: 'Urgent', status: 'Open', assignedTo: '-', slaDeadline: '2024-01-26 10:00', createdDate: '2024-01-26' },
];

export const projects = [
  { id: 1, code: 'PRJ001', name: 'ASuit ERP v2.0', customer: 'Internal', type: 'Internal', manager: 'Amit Sharma', status: 'In Progress', progress: 65, budget: 5000000, spent: 3250000, startDate: '2024-01-01', endDate: '2024-06-30' },
  { id: 2, code: 'PRJ002', name: 'CloudNine Portal', customer: 'CloudNine Solutions', type: 'External', manager: 'Rajesh Kumar', status: 'In Progress', progress: 40, budget: 1800000, spent: 720000, startDate: '2024-01-15', endDate: '2024-04-30' },
  { id: 3, code: 'PRJ003', name: 'MegaCorp Integration', customer: 'MegaCorp Industries', type: 'External', manager: 'Karan Singh', status: 'Initiated', progress: 10, budget: 4500000, spent: 450000, startDate: '2024-02-01', endDate: '2024-08-31' },
  { id: 4, code: 'PRJ004', name: 'Mobile App Development', customer: 'Internal', type: 'R&D', manager: 'Amit Sharma', status: 'In Progress', progress: 25, budget: 2000000, spent: 500000, startDate: '2024-01-10', endDate: '2024-07-31' },
];

export const leaveApplications = [
  { id: 1, employee: 'Meera Joshi', type: 'Annual Leave', from: '2024-01-25', to: '2024-01-30', days: 4, status: 'Approved', reason: 'Family vacation' },
  { id: 2, employee: 'Rajesh Kumar', type: 'Sick Leave', from: '2024-01-28', to: '2024-01-29', days: 2, status: 'Pending Approval', reason: 'Fever and cold' },
  { id: 3, employee: 'Karan Singh', type: 'Casual Leave', from: '2024-02-01', to: '2024-02-01', days: 1, status: 'Pending Authorization', reason: 'Personal work' },
  { id: 4, employee: 'Sneha Patil', type: 'Annual Leave', from: '2024-02-10', to: '2024-02-15', days: 4, status: 'Draft', reason: 'Wedding ceremony' },
];

export const expenseClaims = [
  { id: 1, employee: 'Sneha Patil', category: 'Travel', amount: 8500, date: '2024-01-20', description: 'Client visit - Mumbai', status: 'Approved', receipt: true },
  { id: 2, employee: 'Rahul Desai', category: 'Client Entertainment', amount: 12000, date: '2024-01-22', description: 'Dinner with MegaCorp team', status: 'Pending Approval', receipt: true },
  { id: 3, employee: 'Rajesh Kumar', category: 'Office Supplies', amount: 3500, date: '2024-01-23', description: 'Whiteboard markers and sticky notes', status: 'Submitted', receipt: true },
  { id: 4, employee: 'Deepa Nair', category: 'Transport', amount: 1200, date: '2024-01-24', description: 'Cab to client office', status: 'Draft', receipt: false },
];

export const attendanceData = [
  { date: '2024-01-25', present: 10, absent: 1, onLeave: 1, late: 2, totalHours: 82 },
  { date: '2024-01-24', present: 11, absent: 0, onLeave: 1, late: 1, totalHours: 88 },
  { date: '2024-01-23', present: 12, absent: 0, onLeave: 0, late: 0, totalHours: 96 },
  { date: '2024-01-22', present: 10, absent: 1, onLeave: 1, late: 3, totalHours: 80 },
  { date: '2024-01-21', present: 11, absent: 0, onLeave: 1, late: 1, totalHours: 88 },
];

export const performanceCycles = [
  { id: 1, name: 'Annual Review 2024', period: 'Jan 2024 - Dec 2024', type: 'Annual', status: 'Self Appraisal', employees: 12, deadline: '2024-02-15' },
  { id: 2, name: 'Q4 2023 Review', period: 'Oct 2023 - Dec 2023', type: 'Quarterly', status: 'Completed', employees: 11, deadline: '2024-01-15' },
  { id: 3, name: 'Q1 2024 Review', period: 'Jan 2024 - Mar 2024', type: 'Quarterly', status: 'Not Started', employees: 12, deadline: '2024-04-15' },
];

export const payrollPeriods = [
  { id: 1, name: 'January 2024', period: 'Jan 1 - Jan 31', payDate: '2024-02-01', status: 'Processing', employees: 12, totalAmount: 1850000 },
  { id: 2, name: 'December 2023', period: 'Dec 1 - Dec 31', payDate: '2024-01-01', status: 'Completed', employees: 11, totalAmount: 1680000 },
  { id: 3, name: 'November 2023', period: 'Nov 1 - Nov 30', payDate: '2023-12-01', status: 'Completed', employees: 11, totalAmount: 1680000 },
];

export const assets = [
  { id: 1, code: 'AST001', name: 'Dell Server R740', category: 'IT Equipment', purchaseDate: '2023-06-15', value: 450000, currentValue: 382500, location: 'Server Room', status: 'Capitalized' },
  { id: 2, code: 'AST002', name: 'Office Furniture Set', category: 'Furniture', purchaseDate: '2022-01-10', value: 350000, currentValue: 210000, location: 'Floor 1', status: 'Partially Depreciated' },
  { id: 3, code: 'AST003', name: 'Company Car - Toyota', category: 'Vehicle', purchaseDate: '2023-03-20', value: 1800000, currentValue: 1530000, location: 'Parking', status: 'Capitalized' },
  { id: 4, code: 'AST004', name: 'Air Conditioning Units', category: 'Equipment', purchaseDate: '2021-05-01', value: 280000, currentValue: 84000, location: 'Floor 1 & 2', status: 'Fully Depreciated' },
];

export const workOrders = [
  { id: 'WO-001', item: 'Custom Module A', qty: 100, produced: 75, status: 'In Progress', startDate: '2024-01-15', endDate: '2024-02-15', bom: 'BOM-001' },
  { id: 'WO-002', item: 'Assembly Kit B', qty: 50, produced: 0, status: 'Approved', startDate: '2024-02-01', endDate: '2024-02-28', bom: 'BOM-002' },
  { id: 'WO-003', item: 'Component C', qty: 200, produced: 200, status: 'Completed', startDate: '2024-01-01', endDate: '2024-01-20', bom: 'BOM-003' },
];

export const qualityInspections = [
  { id: 'QI-001', reference: 'PO-002', type: 'Incoming', item: 'Laptop - Dell XPS 15', date: '2024-01-22', inspected: 15, accepted: 14, rejected: 1, status: 'Completed' },
  { id: 'QI-002', reference: 'WO-001', type: 'In-process', item: 'Custom Module A', date: '2024-01-25', inspected: 50, accepted: 48, rejected: 2, status: 'Submitted' },
  { id: 'QI-003', reference: 'SO-001', type: 'Final', item: 'Assembly Kit B', date: '2024-01-26', inspected: 0, accepted: 0, rejected: 0, status: 'Draft' },
];

export const users = [
  { id: 1, name: 'Vikram Patel', email: 'vikram@asuit.com', role: 'Super Admin', status: 'Active', lastLogin: '2024-01-26 09:30' },
  { id: 2, name: 'Anita Desai', email: 'anita@asuit.com', role: 'Finance Manager', status: 'Active', lastLogin: '2024-01-26 08:45' },
  { id: 3, name: 'Priya Sharma', email: 'priya@asuit.com', role: 'HR Manager', status: 'Active', lastLogin: '2024-01-26 09:15' },
  { id: 4, name: 'Rahul Desai', email: 'rahul@asuit.com', role: 'Sales Manager', status: 'Active', lastLogin: '2024-01-25 17:30' },
  { id: 5, name: 'Amit Sharma', email: 'amit@asuit.com', role: 'Tech Lead', status: 'Active', lastLogin: '2024-01-26 09:00' },
  { id: 6, name: 'Deepa Nair', email: 'deepa@asuit.com', role: 'Support Lead', status: 'Active', lastLogin: '2024-01-26 09:20' },
];

export const revenueData = [
  { month: 'Aug', revenue: 850000, expenses: 520000 },
  { month: 'Sep', revenue: 920000, expenses: 580000 },
  { month: 'Oct', revenue: 1100000, expenses: 610000 },
  { month: 'Nov', revenue: 1250000, expenses: 650000 },
  { month: 'Dec', revenue: 1680000, expenses: 720000 },
  { month: 'Jan', revenue: 1850000, expenses: 780000 },
];

export const departmentData = [
  { name: 'Engineering', employees: 5, budget: 2500000 },
  { name: 'Sales', employees: 2, budget: 800000 },
  { name: 'HR', employees: 1, budget: 300000 },
  { name: 'Finance', employees: 2, budget: 400000 },
  { name: 'Support', employees: 1, budget: 350000 },
  { name: 'Management', employees: 1, budget: 500000 },
];

export const salesPipelineData = [
  { stage: 'Prospecting', count: 8, value: 450000 },
  { stage: 'Qualification', count: 5, value: 320000 },
  { stage: 'Proposal', count: 3, value: 580000 },
  { stage: 'Negotiation', count: 2, value: 350000 },
  { stage: 'Closed Won', count: 4, value: 720000 },
];

export const notifications = [
  { id: 1, type: 'approval', message: 'Purchase Order PO-003 needs your authorization', time: '5 min ago', read: false },
  { id: 2, type: 'alert', message: 'Stock alert: USB-C Hub below reorder level (3/20)', time: '15 min ago', read: false },
  { id: 3, type: 'ticket', message: 'New urgent ticket: Mobile app crashing on login', time: '30 min ago', read: false },
  { id: 4, type: 'leave', message: 'Rajesh Kumar applied for Sick Leave (2 days)', time: '1 hour ago', read: true },
  { id: 5, type: 'expense', message: 'Rahul Desai submitted expense claim ₹12,000', time: '2 hours ago', read: true },
  { id: 6, type: 'system', message: 'Monthly payroll processing started for January 2024', time: '3 hours ago', read: true },
];

export const webPages = [
  { id: 1, title: 'Home', slug: '/', status: 'Published', template: 'Default', lastModified: '2024-01-20' },
  { id: 2, title: 'About Us', slug: '/about', status: 'Published', template: 'Default', lastModified: '2024-01-15' },
  { id: 3, title: 'Careers', slug: '/careers', status: 'Published', template: 'Careers', lastModified: '2024-01-22' },
  { id: 4, title: 'Contact', slug: '/contact', status: 'Published', template: 'Contact', lastModified: '2024-01-10' },
  { id: 5, title: 'Blog - ERP Trends 2024', slug: '/blog/erp-trends-2024', status: 'Draft', template: 'Blog', lastModified: '2024-01-25' },
];

export const integrations = [
  { id: 1, name: 'Stripe', type: 'Payment Gateway', status: 'Active', lastSync: '2024-01-26' },
  { id: 2, name: 'Razorpay', type: 'Payment Gateway', status: 'Active', lastSync: '2024-01-26' },
  { id: 3, name: 'SendGrid', type: 'Email Service', status: 'Active', lastSync: '2024-01-26' },
  { id: 4, name: 'AWS S3', type: 'Cloud Storage', status: 'Active', lastSync: '2024-01-25' },
  { id: 5, name: 'Twilio', type: 'SMS Provider', status: 'Inactive', lastSync: '-' },
  { id: 6, name: 'Google Calendar', type: 'Productivity', status: 'Active', lastSync: '2024-01-26' },
];

export const systemHealth = {
  cpu: 42,
  memory: 68,
  disk: 55,
  database: 99.9,
  uptime: '45d 12h 30m',
  activeUsers: 8,
  queueSize: 12,
  emailQueue: 3,
};

export const auditLogs = [
  { id: 1, user: 'Vikram Patel', action: 'Approved', module: 'Selling', record: 'SO-002', time: '2024-01-26 09:30:15', ip: '192.168.1.100' },
  { id: 2, user: 'Anita Desai', action: 'Created', module: 'Accounting', record: 'JE-045', time: '2024-01-26 08:45:22', ip: '192.168.1.101' },
  { id: 3, user: 'Priya Sharma', action: 'Updated', module: 'HR > Leaves', record: 'Leave #1', time: '2024-01-26 09:15:08', ip: '192.168.1.102' },
  { id: 4, user: 'Rahul Desai', action: 'Authorized', module: 'Buying', record: 'PO-002', time: '2024-01-25 17:30:45', ip: '192.168.1.103' },
  { id: 5, user: 'Amit Sharma', action: 'Created', module: 'Projects', record: 'PRJ004', time: '2024-01-25 16:20:11', ip: '192.168.1.104' },
];
