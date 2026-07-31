/**
 * Greater Visakhapatnam Municipal Corporation (GVMC)
 * Official Public Data Directory: Wards, Sanitation Inspectors, Complaints & Bins
 */

export const gvmcWards = [
  { id: 'ward-07', name: 'Ward 7 - MVP Colony', zone: 'Zone II', lat: 17.7423, lng: 83.3324, inspector: 'K. Ramakrishna', phone: '+91 98480 12345' },
  { id: 'ward-15', name: 'Ward 15 - Maddilapalem', zone: 'Zone III', lat: 17.7300, lng: 83.3150, inspector: 'P. Srinivas', phone: '+91 98480 34567' },
  { id: 'ward-18', name: 'Ward 18 - Seethammadhara', zone: 'Zone II', lat: 17.7480, lng: 83.3180, inspector: 'T. Mohan', phone: '+91 98480 90123' },
  { id: 'ward-24', name: 'Ward 24 - Dwaraka Nagar', zone: 'Zone III', lat: 17.7245, lng: 83.3082, inspector: 'V. Satyanarayana', phone: '+91 98480 45678' },
  { id: 'ward-28', name: 'Ward 28 - Akkayyapalem', zone: 'Zone III', lat: 17.7320, lng: 83.2990, inspector: 'D. Ramu', phone: '+91 98480 01234' },
  { id: 'ward-32', name: 'Ward 32 - Kancharapalem', zone: 'Zone IV', lat: 17.7250, lng: 83.2840, inspector: 'K. Veera Swamy', phone: '+91 98480 89012' },
  { id: 'ward-35', name: 'Ward 35 - Old Post Office / One Town', zone: 'Zone IV', lat: 17.6970, lng: 83.2920, inspector: 'P. Venkatesh', phone: '+91 98480 55667' },
  { id: 'ward-38', name: 'Ward 38 - Poorna Market Core', zone: 'Zone IV', lat: 17.7020, lng: 83.2980, inspector: 'Ch. Prasad', phone: '+91 98480 56789' },
  { id: 'ward-48', name: 'Ward 48 - NAD Junction', zone: 'Zone V', lat: 17.7390, lng: 83.2510, inspector: 'G. Naidu', phone: '+91 98480 78901' },
  { id: 'ward-52', name: 'Ward 52 - Gopalapatnam', zone: 'Zone V', lat: 17.7550, lng: 83.2260, inspector: 'A. Kondala Rao', phone: '+91 98480 44556' },
  { id: 'ward-62', name: 'Ward 62 - Gajuwaka Industrial', zone: 'Zone VI', lat: 17.6904, lng: 83.2089, inspector: 'M. Appala Raju', phone: '+91 98480 23456' },
  { id: 'ward-68', name: 'Ward 68 - Kurmannapalem', zone: 'Zone VI', lat: 17.6650, lng: 83.1670, inspector: 'B. Suresh', phone: '+91 98480 67890' },
  { id: 'ward-75', name: 'Ward 75 - Pendurthi', zone: 'Zone VIII', lat: 17.7950, lng: 83.2120, inspector: 'S. Tirupathi', phone: '+91 98480 11223' },
  { id: 'ward-01', name: 'Ward 1 - Bheemunipatnam', zone: 'Zone I', lat: 17.8900, lng: 83.4540, inspector: 'R. Varahaalu', phone: '+91 98480 22334' },
  { id: 'ward-04', name: 'Ward 4 - Rushikonda Beach & IT SEZ', zone: 'Zone I', lat: 17.7830, lng: 83.3850, inspector: 'N. Jagadeesh', phone: '+91 98480 33445' }
];

export const gvmcOfficials = [
  {
    name: "Dr. P. Naresh Kumar",
    designation: "Chief Medical Officer of Health (CMOH)",
    department: "Public Health & Sanitation Division",
    office: "GVMC Main Building, Tenneti Bhavan, Visakhapatnam",
    phone: "+91 891 2746401",
    email: "cmoh.gvmc@ap.gov.in"
  },
  {
    name: "Er. P. Venkateswara Rao",
    designation: "Superintending Engineer (Public Health)",
    department: "Solid Waste Management Cell",
    office: "GVMC Public Works Office, Siripuram",
    phone: "+91 891 2754321",
    email: "se.sanitation@gvmc.gov.in"
  },
  {
    name: "K. Ramakrishna",
    designation: "Zonal Sanitation Officer (Zone II)",
    department: "MVP Colony & Seethammadhara Division",
    office: "Zone-II Zonal Office, MVP Colony Sector 4",
    phone: "+91 98480 12345",
    email: "zso.zone2@gvmc.gov.in"
  },
  {
    name: "M. Appala Raju",
    designation: "Zonal Sanitation Officer (Zone VI)",
    department: "Gajuwaka Industrial Belt Division",
    office: "Zone-VI Zonal Office, High School Road Gajuwaka",
    phone: "+91 98480 23456",
    email: "zso.zone6@gvmc.gov.in"
  }
];

export const initialComplaints = [
  {
    id: "GVMC-CMP-90412",
    citizenName: "Ramesh Varma",
    citizenPhone: "+91 98491 88234",
    category: "Bin Overflow",
    ward: "Ward 62 - Gajuwaka Industrial",
    location: "High School Road Junction, Gajuwaka",
    landmark: "Opposite State Bank of India Branch",
    lat: 17.6904,
    lng: 83.2089,
    description: "Garbage bin overflowing near market entrance, blocking vendor walkway.",
    status: "Cleaning in Progress", // Submitted | Assigned | Cleaning in Progress | Verified | Completed
    assignedStaff: "M. Appala Raju (Sanitation Inspector)",
    assignedStaffPhone: "+91 98480 23456",
    submittedAt: "2026-08-01 08:30 AM",
    expectedSla: "2 Hours",
    beforePhoto: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=400&q=80",
    afterPhoto: null,
    priority: "High Risk"
  },
  {
    id: "GVMC-CMP-90413",
    citizenName: "Sowmya Lakshmi",
    citizenPhone: "+91 94402 11982",
    category: "Uncollected Vendor Waste",
    ward: "Ward 38 - Poorna Market Core",
    location: "Main Road Market Gate #2",
    landmark: "Near Heritage Clock Tower",
    lat: 17.7020,
    lng: 83.2980,
    description: "Organic vegetable waste piled up on road after morning market hours.",
    status: "Assigned",
    assignedStaff: "Ch. Prasad (Sanitation Inspector)",
    assignedStaffPhone: "+91 98480 56789",
    submittedAt: "2026-08-01 09:15 AM",
    expectedSla: "3 Hours",
    beforePhoto: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=400&q=80",
    afterPhoto: null,
    priority: "High Risk"
  },
  {
    id: "GVMC-CMP-90414",
    citizenName: "K. Satish Kumar",
    citizenPhone: "+91 98850 44321",
    category: "Clogged Drain",
    ward: "Ward 7 - MVP Colony",
    location: "Sector 4 Main Market Corridor",
    landmark: "Behind Rythu Bazaar Complex",
    lat: 17.7423,
    lng: 83.3324,
    description: "Stormwater drain blocked with plastic waste causing stagnant water accumulation.",
    status: "Submitted",
    assignedStaff: "Unassigned",
    assignedStaffPhone: "",
    submittedAt: "2026-08-01 10:05 AM",
    expectedSla: "4 Hours",
    beforePhoto: null,
    afterPhoto: null,
    priority: "Medium Risk"
  },
  {
    id: "GVMC-CMP-90415",
    citizenName: "P. Anuradha",
    citizenPhone: "+91 91002 77890",
    category: "Bin Overflow",
    ward: "Ward 15 - Maddilapalem",
    location: "RTC Bus Stand Gate #3",
    landmark: "Near Footover Bridge",
    lat: 17.7300,
    lng: 83.3150,
    description: "Public 1100L compactor bin completely full.",
    status: "Completed",
    assignedStaff: "P. Srinivas (Sanitation Inspector)",
    assignedStaffPhone: "+91 98480 34567",
    submittedAt: "2026-07-31 04:00 PM",
    expectedSla: "Completed",
    beforePhoto: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=400&q=80",
    afterPhoto: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80",
    priority: "Low Risk"
  }
];

export const publicDustbins = [
  { id: 'bin-1', name: 'MVP Rythu Bazaar Bin 1', ward: 'Ward 7', lat: 17.7423, lng: 83.3324, capacity: '1100L Compactor', status: '75% Full (Medium)' },
  { id: 'bin-2', name: 'Gajuwaka Market Bin A', ward: 'Ward 62', lat: 17.6904, lng: 83.2089, capacity: '1100L Compactor', status: '92% Full (Very High)' },
  { id: 'bin-3', name: 'Maddilapalem Bus Stand Bin', ward: 'Ward 15', lat: 17.7300, lng: 83.3150, capacity: '240L Twin Bin', status: '40% Full (Low)' },
  { id: 'bin-4', name: 'Dwaraka Nagar Diamond Park', ward: 'Ward 24', lat: 17.7245, lng: 83.3082, capacity: '240L Twin Bin', status: '30% Full (Low)' },
  { id: 'bin-5', name: 'Poorna Market Core Bin #3', ward: 'Ward 38', lat: 17.7020, lng: 83.2980, capacity: '1100L Compactor', status: '88% Full (High)' },
  { id: 'bin-6', name: 'Kancharapalem Gate Bin', ward: 'Ward 32', lat: 17.7250, lng: 83.2840, capacity: '240L Twin Bin', status: '82% Full (High)' },
  { id: 'bin-7', name: 'Rushikonda Beach Viewpoint', ward: 'Ward 4', lat: 17.7830, lng: 83.3850, capacity: '240L Eco Bin', status: '20% Full (Low)' }
];
