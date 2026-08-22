import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, '..', 'data', 'lifeflow_db.json');

const INITIAL_DB = {
  users: [],
  inventory: [],
  requests: [],
  donations: [],
  camps: [],
  auditLogs: []
};

class Database {
  constructor() {
    this.data = { ...INITIAL_DB };
    this.init();
  }

  init() {
    try {
      const dataDir = path.dirname(DB_FILE);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.data = { ...INITIAL_DB };
        this.seedInitialData();
        this.save();
      }
    } catch (err) {
      console.error('Database initialization error:', err);
      this.data = { ...INITIAL_DB };
      this.seedInitialData();
      this.save();
    }
  }

  save() {
    try {
      const tempPath = `${DB_FILE}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(this.data, null, 2), 'utf-8');
      fs.renameSync(tempPath, DB_FILE);
    } catch (err) {
      console.error('Database save error:', err);
    }
  }

  seedInitialData() {
    const passwordHashAdmin = bcrypt.hashSync('Admin@123', 10);
    const passwordHashStaff = bcrypt.hashSync('Staff@123', 10);
    const passwordHashDonor = bcrypt.hashSync('Donor@123', 10);
    const passwordHashPatient = bcrypt.hashSync('Patient@123', 10);

    const now = new Date();
    const subDays = (d) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();
    const addDays = (d) => new Date(now.getTime() + d * 24 * 60 * 60 * 1000).toISOString();

    const adminId = 'usr-admin-01';
    const staff1Id = 'usr-staff-01';
    const staff2Id = 'usr-staff-02';
    const donor1Id = 'usr-donor-01';
    const donor2Id = 'usr-donor-02';
    const donor3Id = 'usr-donor-03';
    const donor4Id = 'usr-donor-04';
    const patient1Id = 'usr-pat-01';
    const patient2Id = 'usr-pat-02';
    const patient3Id = 'usr-pat-03';

    this.data.users = [
      {
        id: adminId,
        name: 'Dr. Arthur Mitchell',
        email: 'admin@lifeflow.org',
        passwordHash: passwordHashAdmin,
        role: 'ADMIN',
        bloodGroup: 'O+',
        phone: '+1 (555) 019-2834',
        address: 'Central Health HQ, 100 Metro Ave, Suite 400',
        age: 48,
        gender: 'Male',
        weight: 78,
        healthEligibility: { eligible: true, notes: 'Full Administrator Clearance' },
        lastDonationDate: subDays(120),
        status: 'ACTIVE',
        createdAt: subDays(365),
        updatedAt: subDays(10)
      },
      {
        id: staff1Id,
        name: 'Elena Rostova, RN',
        email: 'staff@lifeflow.org',
        passwordHash: passwordHashStaff,
        role: 'STAFF',
        bloodGroup: 'A+',
        phone: '+1 (555) 024-8891',
        address: 'LifeFlow Blood Center, Station 3',
        age: 34,
        gender: 'Female',
        weight: 62,
        healthEligibility: { eligible: true, notes: 'Lead Inventory & Screening Nurse' },
        lastDonationDate: subDays(90),
        status: 'ACTIVE',
        createdAt: subDays(300),
        updatedAt: subDays(5)
      },
      {
        id: staff2Id,
        name: 'David Kim',
        email: 'david.staff@lifeflow.org',
        passwordHash: passwordHashStaff,
        role: 'STAFF',
        bloodGroup: 'B+',
        phone: '+1 (555) 039-4412',
        address: 'LifeFlow Dispatch & Lab Unit',
        age: 39,
        gender: 'Male',
        weight: 74,
        healthEligibility: { eligible: true, notes: 'Serology Lab Specialist' },
        lastDonationDate: subDays(65),
        status: 'ACTIVE',
        createdAt: subDays(200),
        updatedAt: subDays(3)
      },
      {
        id: donor1Id,
        name: 'Marcus Vance',
        email: 'donor@lifeflow.org',
        passwordHash: passwordHashDonor,
        role: 'DONOR',
        bloodGroup: 'O-',
        phone: '+1 (555) 782-9012',
        address: '422 Pinecrest Drive, Apt 4B',
        age: 29,
        gender: 'Male',
        weight: 76,
        healthEligibility: { eligible: true, notes: 'Universal donor, all test panels clear' },
        lastDonationDate: subDays(70),
        totalDonations: 8,
        status: 'ACTIVE',
        createdAt: subDays(400),
        updatedAt: subDays(2)
      },
      {
        id: donor2Id,
        name: 'Sarah Jenkins',
        email: 'sarah.donor@gmail.com',
        passwordHash: passwordHashDonor,
        role: 'DONOR',
        bloodGroup: 'A-',
        phone: '+1 (555) 438-1129',
        address: '78 Elmhurst Way',
        age: 26,
        gender: 'Female',
        weight: 58,
        healthEligibility: { eligible: true, notes: 'Active regular donor' },
        lastDonationDate: subDays(25),
        totalDonations: 4,
        status: 'ACTIVE',
        createdAt: subDays(180),
        updatedAt: subDays(25)
      },
      {
        id: donor3Id,
        name: 'Carlos Mendez',
        email: 'carlos.m@gmail.com',
        passwordHash: passwordHashDonor,
        role: 'DONOR',
        bloodGroup: 'B+',
        phone: '+1 (555) 902-3341',
        address: '1504 Sunset Blvd',
        age: 35,
        gender: 'Male',
        weight: 82,
        healthEligibility: { eligible: true, notes: 'Healthy, no medication' },
        lastDonationDate: subDays(110),
        totalDonations: 12,
        status: 'ACTIVE',
        createdAt: subDays(600),
        updatedAt: subDays(110)
      },
      {
        id: donor4Id,
        name: 'Priya Sharma',
        email: 'priya.s@gmail.com',
        passwordHash: passwordHashDonor,
        role: 'DONOR',
        bloodGroup: 'AB+',
        phone: '+1 (555) 671-8890',
        address: '900 Oakridge Terrace',
        age: 31,
        gender: 'Female',
        weight: 64,
        healthEligibility: { eligible: true, notes: 'Plasma & platelet donor' },
        lastDonationDate: subDays(45),
        totalDonations: 6,
        status: 'ACTIVE',
        createdAt: subDays(280),
        updatedAt: subDays(45)
      },
      {
        id: patient1Id,
        name: 'Emily Watson',
        email: 'patient@lifeflow.org',
        passwordHash: passwordHashPatient,
        role: 'PATIENT',
        bloodGroup: 'O+',
        phone: '+1 (555) 349-8876',
        address: '614 Highland Court',
        age: 42,
        gender: 'Female',
        weight: 65,
        medicalHistory: 'Severe Anemia, Elective Knee Replacement Recovery',
        emergencyContact: 'Mark Watson (+1 555-349-8877)',
        status: 'ACTIVE',
        createdAt: subDays(90),
        updatedAt: subDays(2)
      },
      {
        id: patient2Id,
        name: 'Robert Sterling',
        email: 'robert.s@gmail.com',
        passwordHash: passwordHashPatient,
        role: 'PATIENT',
        bloodGroup: 'B-',
        phone: '+1 (555) 910-2234',
        address: '22 Riverdale Way',
        age: 57,
        gender: 'Male',
        weight: 80,
        medicalHistory: 'Cardiovascular bypass surgery prep',
        emergencyContact: 'Laura Sterling (+1 555-910-2235)',
        status: 'ACTIVE',
        createdAt: subDays(40),
        updatedAt: subDays(1)
      },
      {
        id: patient3Id,
        name: 'Amara Chen',
        email: 'amara.chen@gmail.com',
        passwordHash: passwordHashPatient,
        role: 'PATIENT',
        bloodGroup: 'AB-',
        phone: '+1 (555) 883-9901',
        address: '304 Silver Springs Rd',
        age: 28,
        gender: 'Female',
        weight: 55,
        medicalHistory: 'Thrombocytopenia requiring emergency platelets',
        emergencyContact: 'Ken Chen (+1 555-883-9902)',
        status: 'ACTIVE',
        createdAt: subDays(15),
        updatedAt: subDays(1)
      }
    ];

    // Seed Blood Inventory (various groups, components, expiring soon vs stable)
    this.data.inventory = [
      {
        id: 'inv-001',
        bagId: 'BAG-A1092',
        bloodGroup: 'O+',
        component: 'Whole Blood',
        units: 450,
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        collectedDate: subDays(10),
        expiryDate: addDays(25),
        status: 'Available',
        storageLocation: 'Fridge-A / Rack-1 / Shelf-2',
        notes: 'Screening clear, CMV negative'
      },
      {
        id: 'inv-002',
        bagId: 'BAG-A1093',
        bloodGroup: 'O+',
        component: 'Red Blood Cells',
        units: 300,
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        collectedDate: subDays(14),
        expiryDate: addDays(21),
        status: 'Available',
        storageLocation: 'Fridge-A / Rack-1 / Shelf-3',
        notes: 'Leukoreduced'
      },
      {
        id: 'inv-003',
        bagId: 'BAG-B2044',
        bloodGroup: 'O-',
        component: 'Whole Blood',
        units: 450,
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        collectedDate: subDays(8),
        expiryDate: addDays(27),
        status: 'Available',
        storageLocation: 'Fridge-A / Rack-2 / Shelf-1 (Universal)',
        notes: 'Universal donor stock - Emergency reserve'
      },
      {
        id: 'inv-004',
        bagId: 'BAG-B2045',
        bloodGroup: 'O-',
        component: 'Red Blood Cells',
        units: 300,
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        collectedDate: subDays(32),
        expiryDate: addDays(3), // EXPIRING SOON!
        status: 'Available',
        storageLocation: 'Fridge-A / Rack-2 / Shelf-2',
        notes: 'Priority dispatch - Expiry warning'
      },
      {
        id: 'inv-005',
        bagId: 'BAG-C3011',
        bloodGroup: 'A+',
        component: 'Whole Blood',
        units: 450,
        donorId: donor2Id,
        donorName: 'Sarah Jenkins',
        collectedDate: subDays(18),
        expiryDate: addDays(17),
        status: 'Available',
        storageLocation: 'Fridge-B / Rack-1 / Shelf-1',
        notes: 'Standard stock'
      },
      {
        id: 'inv-006',
        bagId: 'BAG-C3012',
        bloodGroup: 'A+',
        component: 'Platelets',
        units: 250,
        donorId: donor2Id,
        donorName: 'Sarah Jenkins',
        collectedDate: subDays(2),
        expiryDate: addDays(3), // EXPIRING SOON!
        status: 'Available',
        storageLocation: 'Agitator Unit 1',
        notes: 'Single donor apheresis platelets'
      },
      {
        id: 'inv-007',
        bagId: 'BAG-D4099',
        bloodGroup: 'A-',
        component: 'Whole Blood',
        units: 450,
        donorId: donor2Id,
        donorName: 'Sarah Jenkins',
        collectedDate: subDays(20),
        expiryDate: addDays(15),
        status: 'Available',
        storageLocation: 'Fridge-B / Rack-2 / Shelf-1',
        notes: 'Screened for pediatric compatibility'
      },
      {
        id: 'inv-008',
        bagId: 'BAG-E5120',
        bloodGroup: 'B+',
        component: 'Whole Blood',
        units: 450,
        donorId: donor3Id,
        donorName: 'Carlos Mendez',
        collectedDate: subDays(6),
        expiryDate: addDays(29),
        status: 'Available',
        storageLocation: 'Fridge-C / Rack-1 / Shelf-1',
        notes: 'High viability'
      },
      {
        id: 'inv-009',
        bagId: 'BAG-E5121',
        bloodGroup: 'B+',
        component: 'Plasma',
        units: 200,
        donorId: donor3Id,
        donorName: 'Carlos Mendez',
        collectedDate: subDays(40),
        expiryDate: addDays(325),
        status: 'Available',
        storageLocation: 'Deep Freeze -30C / Rack-2',
        notes: 'Fresh Frozen Plasma (FFP)'
      },
      {
        id: 'inv-010',
        bagId: 'BAG-F6088',
        bloodGroup: 'B-',
        component: 'Whole Blood',
        units: 450,
        donorId: donor3Id,
        donorName: 'Carlos Mendez',
        collectedDate: subDays(28),
        expiryDate: addDays(7), // EXPIRING IN 7 DAYS
        status: 'Available',
        storageLocation: 'Fridge-C / Rack-2 / Shelf-3',
        notes: 'Rare Group reserve'
      },
      {
        id: 'inv-011',
        bagId: 'BAG-G7001',
        bloodGroup: 'AB+',
        component: 'Plasma',
        units: 250,
        donorId: donor4Id,
        donorName: 'Priya Sharma',
        collectedDate: subDays(15),
        expiryDate: addDays(350),
        status: 'Available',
        storageLocation: 'Deep Freeze -30C / Rack-1',
        notes: 'Universal Plasma Donor'
      },
      {
        id: 'inv-012',
        bagId: 'BAG-G7002',
        bloodGroup: 'AB+',
        component: 'Whole Blood',
        units: 450,
        donorId: donor4Id,
        donorName: 'Priya Sharma',
        collectedDate: subDays(5),
        expiryDate: addDays(30),
        status: 'Available',
        storageLocation: 'Fridge-D / Rack-1 / Shelf-1',
        notes: 'Universal recipient blood'
      },
      {
        id: 'inv-013',
        bagId: 'BAG-H8019',
        bloodGroup: 'AB-',
        component: 'Whole Blood',
        units: 450,
        donorId: donor4Id,
        donorName: 'Priya Sharma',
        collectedDate: subDays(22),
        expiryDate: addDays(13),
        status: 'Available',
        storageLocation: 'Fridge-D / Rack-2 / Shelf-2',
        notes: 'Ultra rare blood group'
      },
      {
        id: 'inv-014',
        bagId: 'BAG-H8020',
        bloodGroup: 'AB-',
        component: 'Platelets',
        units: 250,
        donorId: donor4Id,
        donorName: 'Priya Sharma',
        collectedDate: subDays(1),
        expiryDate: addDays(4),
        status: 'Reserved',
        storageLocation: 'Agitator Unit 2',
        notes: 'Allocated for Patient Amara Chen'
      }
    ];

    // Seed Patient Blood Requests
    this.data.requests = [
      {
        id: 'req-001',
        patientId: patient1Id,
        patientName: 'Emily Watson',
        bloodGroup: 'O+',
        unitsNeeded: 2,
        component: 'Whole Blood',
        hospitalName: 'St. Jude Memorial Hospital',
        doctorName: 'Dr. Gregory Vance',
        doctorContact: '+1 (555) 880-1928',
        urgency: 'URGENT',
        status: 'FULFILLED',
        rejectionReason: null,
        allocatedBags: ['BAG-A1090', 'BAG-A1091'],
        requestDate: subDays(15),
        fulfilledDate: subDays(14),
        notes: 'Post-op transfusion completed successfully'
      },
      {
        id: 'req-002',
        patientId: patient1Id,
        patientName: 'Emily Watson',
        bloodGroup: 'O+',
        unitsNeeded: 1,
        component: 'Red Blood Cells',
        hospitalName: 'St. Jude Memorial Hospital',
        doctorName: 'Dr. Gregory Vance',
        doctorContact: '+1 (555) 880-1928',
        urgency: 'NORMAL',
        status: 'APPROVED',
        rejectionReason: null,
        allocatedBags: ['BAG-A1093'],
        requestDate: subDays(2),
        fulfilledDate: null,
        notes: 'Scheduled transfusion for Saturday morning'
      },
      {
        id: 'req-003',
        patientId: patient2Id,
        patientName: 'Robert Sterling',
        bloodGroup: 'B-',
        unitsNeeded: 2,
        component: 'Whole Blood',
        hospitalName: 'Metro General Cardiac Wing',
        doctorName: 'Dr. Linda Ross',
        doctorContact: '+1 (555) 601-3490',
        urgency: 'CRITICAL',
        status: 'DISPATCHED',
        rejectionReason: null,
        allocatedBags: ['BAG-F6088'],
        requestDate: subDays(1),
        fulfilledDate: null,
        notes: 'Emergency ambulance courier in transit'
      },
      {
        id: 'req-004',
        patientId: patient3Id,
        patientName: 'Amara Chen',
        bloodGroup: 'AB-',
        unitsNeeded: 1,
        component: 'Platelets',
        hospitalName: 'City Children & Women Specialty Clinic',
        doctorName: 'Dr. Nathan Bailey',
        doctorContact: '+1 (555) 777-1092',
        urgency: 'CRITICAL',
        status: 'APPROVED',
        rejectionReason: null,
        allocatedBags: ['BAG-H8020'],
        requestDate: subDays(1),
        fulfilledDate: null,
        notes: 'Matching platelets reserved in agitator unit'
      },
      {
        id: 'req-005',
        patientId: patient2Id,
        patientName: 'Robert Sterling',
        bloodGroup: 'B-',
        unitsNeeded: 1,
        component: 'Plasma',
        hospitalName: 'Northwest Regional Hospital',
        doctorName: 'Dr. Karen Walker',
        doctorContact: '+1 (555) 330-9102',
        urgency: 'NORMAL',
        status: 'PENDING',
        rejectionReason: null,
        allocatedBags: [],
        requestDate: subDays(0),
        fulfilledDate: null,
        notes: 'Awaiting lab screening verification'
      }
    ];

    // Seed Past Donations
    this.data.donations = [
      {
        id: 'don-001',
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        bloodGroup: 'O-',
        bagId: 'BAG-B2044',
        units: 450,
        bloodPressure: '120/80',
        hemoglobin: 15.2,
        donationDate: subDays(70),
        campName: 'Central LifeFlow Blood Bank',
        status: 'COMPLETED',
        certificateId: 'CERT-LF-99201'
      },
      {
        id: 'don-002',
        donorId: donor1Id,
        donorName: 'Marcus Vance',
        bloodGroup: 'O-',
        bagId: 'BAG-B1802',
        units: 450,
        bloodPressure: '118/78',
        hemoglobin: 14.9,
        donationDate: subDays(135),
        campName: 'City Tech Park Donation Drive',
        status: 'COMPLETED',
        certificateId: 'CERT-LF-88120'
      },
      {
        id: 'don-003',
        donorId: donor2Id,
        donorName: 'Sarah Jenkins',
        bloodGroup: 'A-',
        bagId: 'BAG-C3011',
        units: 450,
        bloodPressure: '115/75',
        hemoglobin: 13.8,
        donationDate: subDays(25),
        campName: 'Metro University Mega Blood Camp',
        status: 'COMPLETED',
        certificateId: 'CERT-LF-99404'
      },
      {
        id: 'don-004',
        donorId: donor3Id,
        donorName: 'Carlos Mendez',
        bloodGroup: 'B+',
        bagId: 'BAG-E5120',
        units: 450,
        bloodPressure: '122/82',
        hemoglobin: 15.6,
        donationDate: subDays(110),
        campName: 'Central LifeFlow Blood Bank',
        status: 'COMPLETED',
        certificateId: 'CERT-LF-76019'
      },
      {
        id: 'don-005',
        donorId: donor4Id,
        donorName: 'Priya Sharma',
        bloodGroup: 'AB+',
        bagId: 'BAG-G7001',
        units: 450,
        bloodPressure: '110/72',
        hemoglobin: 13.4,
        donationDate: subDays(45),
        campName: 'Civic Center Health Camp',
        status: 'COMPLETED',
        certificateId: 'CERT-LF-98211'
      }
    ];

    // Seed Blood Donation Camps
    this.data.camps = [
      {
        id: 'camp-001',
        name: 'City Tech Park Mega Blood Drive',
        organizer: 'Red Cross & LifeFlow Partners',
        location: 'Silicon Square Plaza, Tech Zone 4',
        date: addDays(5).split('T')[0],
        time: '09:00 AM - 05:00 PM',
        targetUnits: 150,
        collectedUnits: 45,
        status: 'UPCOMING',
        contactPhone: '+1 (555) 991-0022'
      },
      {
        id: 'camp-002',
        name: 'Metro University Annual Youth Camp',
        organizer: 'Student Medical Association',
        location: 'Student Union Quad, University Campus',
        date: addDays(12).split('T')[0],
        time: '10:00 AM - 04:00 PM',
        targetUnits: 200,
        collectedUnits: 0,
        status: 'UPCOMING',
        contactPhone: '+1 (555) 443-8811'
      },
      {
        id: 'camp-003',
        name: 'Community LifeSaver Camp @ Civic Center',
        organizer: 'Rotary Club City Chapter',
        location: 'Main Auditorium, 500 Civic Ave',
        date: subDays(10).split('T')[0],
        time: '08:30 AM - 03:30 PM',
        targetUnits: 100,
        collectedUnits: 112,
        status: 'COMPLETED',
        contactPhone: '+1 (555) 120-7766'
      }
    ];

    // Seed Audit Logs
    this.data.auditLogs = [
      {
        id: 'log-001',
        timestamp: subDays(2),
        userId: staff1Id,
        userName: 'Elena Rostova, RN',
        role: 'STAFF',
        action: 'INVENTORY_ADD',
        details: 'Added Whole Blood unit BAG-A1092 (O+) from donor Marcus Vance'
      },
      {
        id: 'log-002',
        timestamp: subDays(1),
        userId: staff1Id,
        userName: 'Elena Rostova, RN',
        role: 'STAFF',
        action: 'REQUEST_APPROVE',
        details: 'Approved Blood Request req-004 for Patient Amara Chen (Platelets AB-)'
      },
      {
        id: 'log-003',
        timestamp: subDays(1),
        userId: adminId,
        userName: 'Dr. Arthur Mitchell',
        role: 'ADMIN',
        action: 'USER_UPDATE',
        details: 'Updated medical clearance for Patient Robert Sterling'
      }
    ];
  }

  // --- User Operations ---
  getUsers() {
    return this.data.users;
  }

  getUserById(id) {
    return this.data.users.find(u => u.id === id);
  }

  getUserByEmail(email) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(userData) {
    const newUser = {
      id: `usr-${uuidv4().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'ACTIVE',
      ...userData
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  updateUser(id, updates) {
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    this.data.users[index] = {
      ...this.data.users[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.users[index];
  }

  deleteUser(id) {
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.data.users.splice(index, 1);
    this.save();
    return true;
  }

  // --- Inventory Operations ---
  getInventory() {
    return this.data.inventory;
  }

  getInventoryById(id) {
    return this.data.inventory.find(i => i.id === id);
  }

  createInventory(item) {
    const newItem = {
      id: `inv-${uuidv4().slice(0, 8)}`,
      bagId: item.bagId || `BAG-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: item.status || 'Available',
      ...item
    };
    this.data.inventory.push(newItem);
    this.save();
    return newItem;
  }

  updateInventory(id, updates) {
    const index = this.data.inventory.findIndex(i => i.id === id);
    if (index === -1) return null;
    this.data.inventory[index] = {
      ...this.data.inventory[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.inventory[index];
  }

  deleteInventory(id) {
    const index = this.data.inventory.findIndex(i => i.id === id);
    if (index === -1) return false;
    this.data.inventory.splice(index, 1);
    this.save();
    return true;
  }

  // --- Requests Operations ---
  getRequests() {
    return this.data.requests;
  }

  getRequestById(id) {
    return this.data.requests.find(r => r.id === id);
  }

  createRequest(reqData) {
    const newReq = {
      id: `req-${uuidv4().slice(0, 8)}`,
      requestDate: new Date().toISOString(),
      status: 'PENDING',
      allocatedBags: [],
      ...reqData
    };
    this.data.requests.unshift(newReq);
    this.save();
    return newReq;
  }

  updateRequest(id, updates) {
    const index = this.data.requests.findIndex(r => r.id === id);
    if (index === -1) return null;
    this.data.requests[index] = {
      ...this.data.requests[index],
      ...updates
    };
    this.save();
    return this.data.requests[index];
  }

  deleteRequest(id) {
    const index = this.data.requests.findIndex(r => r.id === id);
    if (index === -1) return false;
    this.data.requests.splice(index, 1);
    this.save();
    return true;
  }

  // --- Donations Operations ---
  getDonations() {
    return this.data.donations;
  }

  createDonation(donationData) {
    const newDonation = {
      id: `don-${uuidv4().slice(0, 8)}`,
      certificateId: `CERT-LF-${Math.floor(10000 + Math.random() * 90000)}`,
      donationDate: new Date().toISOString(),
      status: 'COMPLETED',
      ...donationData
    };
    this.data.donations.unshift(newDonation);
    this.save();
    return newDonation;
  }

  // --- Camps Operations ---
  getCamps() {
    return this.data.camps;
  }

  createCamp(campData) {
    const newCamp = {
      id: `camp-${uuidv4().slice(0, 8)}`,
      collectedUnits: 0,
      status: 'UPCOMING',
      ...campData
    };
    this.data.camps.unshift(newCamp);
    this.save();
    return newCamp;
  }

  updateCamp(id, updates) {
    const index = this.data.camps.findIndex(c => c.id === id);
    if (index === -1) return null;
    this.data.camps[index] = {
      ...this.data.camps[index],
      ...updates
    };
    this.save();
    return this.data.camps[index];
  }

  deleteCamp(id) {
    const index = this.data.camps.findIndex(c => c.id === id);
    if (index === -1) return false;
    this.data.camps.splice(index, 1);
    this.save();
    return true;
  }

  // --- Audit Logs ---
  getAuditLogs() {
    return this.data.auditLogs;
  }

  addAuditLog(log) {
    const newLog = {
      id: `log-${uuidv4().slice(0, 8)}`,
      timestamp: new Date().toISOString(),
      ...log
    };
    this.data.auditLogs.unshift(newLog);
    if (this.data.auditLogs.length > 200) {
      this.data.auditLogs.pop();
    }
    this.save();
    return newLog;
  }
}

export const db = new Database();
export default db;
