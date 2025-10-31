/**
 * Call2Recycle Battery Recycling Locations - Dallas Area
 * Data compiled from Call2Recycle.org and Dallas municipal sources
 */

export interface Call2RecycleLocation {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  latitude: number
  longitude: number
  phone?: string
  website?: string
  acceptsTypes: string[]
  verified: boolean
  description: string
  hours?: {
    [key: string]: string
  }
}

export const dallasCall2RecycleLocations: Call2RecycleLocation[] = [
  {
    id: 'c2r_001',
    name: 'Dallas County Home Chemical Collection Center',
    address: '11234 Plano Road',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75243',
    latitude: 32.9254,
    longitude: -96.7732,
    phone: '214-553-1765',
    website: 'https://dallas.gov/departments/sanitation/Pages/hhw.aspx',
    acceptsTypes: ['All types', 'Lead-acid', 'Lithium-ion', 'Alkaline', 'Rechargeable'],
    verified: true,
    description: 'Dallas County facility accepting all battery types. Proof of residency required.',
    hours: {
      tuesday: '9:00 AM - 7:30 PM',
      wednesday: '8:30 AM - 5:00 PM',
      thursday: '8:30 AM - 5:00 PM',
      '2nd_saturday': '9:00 AM - 3:00 PM',
      '4th_saturday': '9:00 AM - 3:00 PM'
    }
  },
  {
    id: 'c2r_002',
    name: 'Home Depot - Fort Worth Ave',
    address: '2610 Fort Worth Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75211',
    latitude: 32.7658,
    longitude: -96.8424,
    phone: '214-331-3333',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot location with Call2Recycle program',
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 9:00 PM'
    }
  },
  {
    id: 'c2r_003',
    name: 'Best Buy - Northwest Highway',
    address: '6535 W Northwest Hwy',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75225',
    latitude: 32.8604,
    longitude: -96.7653,
    phone: '972-243-5000',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling - accepts most consumer batteries',
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_004',
    name: 'Target - Park Lane',
    address: '5070 Greenville Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75206',
    latitude: 32.8344,
    longitude: -96.7693,
    phone: '214-739-4616',
    website: 'https://www.target.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: true,
    description: 'Target store with battery recycling program',
    hours: {
      monday: '8:00 AM - 11:00 PM',
      tuesday: '8:00 AM - 11:00 PM',
      wednesday: '8:00 AM - 11:00 PM',
      thursday: '8:00 AM - 11:00 PM',
      friday: '8:00 AM - 11:00 PM',
      saturday: '8:00 AM - 11:00 PM',
      sunday: '8:00 AM - 10:00 PM'
    }
  },
  {
    id: 'c2r_005',
    name: 'Staples - Lemmon Ave',
    address: '5310 Lemmon Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75209',
    latitude: 32.8198,
    longitude: -96.8098,
    phone: '214-357-8265',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'AA', 'AAA', '9V'],
    verified: true,
    description: 'Staples store participating in Call2Recycle program',
    hours: {
      monday: '8:00 AM - 8:00 PM',
      tuesday: '8:00 AM - 8:00 PM',
      wednesday: '8:00 AM - 8:00 PM',
      thursday: '8:00 AM - 8:00 PM',
      friday: '8:00 AM - 8:00 PM',
      saturday: '9:00 AM - 8:00 PM',
      sunday: '11:00 AM - 6:00 PM'
    }
  },
  {
    id: 'c2r_006',
    name: 'Lowes - Garland',
    address: '4001 Jupiter Rd',
    city: 'Garland',
    state: 'TX',
    zipCode: '75042',
    latitude: 32.9241,
    longitude: -96.6543,
    phone: '972-557-9190',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Lead-acid', 'Lithium-ion'],
    verified: true,
    description: 'Lowes hardware store with battery recycling',
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_007',
    name: 'Walmart Supercenter - Coit Road',
    address: '12720 Coit Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75251',
    latitude: 32.9208,
    longitude: -96.7508,
    phone: '972-774-0077',
    website: 'https://www.walmart.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion'],
    verified: true,
    description: 'Walmart Supercenter with battery recycling program',
    hours: {
      monday: '6:00 AM - 11:00 PM',
      tuesday: '6:00 AM - 11:00 PM',
      wednesday: '6:00 AM - 11:00 PM',
      thursday: '6:00 AM - 11:00 PM',
      friday: '6:00 AM - 11:00 PM',
      saturday: '6:00 AM - 11:00 PM',
      sunday: '7:00 AM - 10:00 PM'
    }
  },
  {
    id: 'c2r_008',
    name: 'Office Depot - LBJ Freeway',
    address: '11730 N Central Expy',
    city: 'Dallas',
    state: ' hydrated',
    zipCode: '75243',
    latitude: 32.9025,
    longitude: -96.7699,
    phone: '972-235-1476',
    website: 'https://www.officedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: true,
    description: 'Office Depot location with battery recycling',
    hours: {
      monday: '8:00 AM - 9:00 PM',
      tuesday: '8:00 AM - 9:00 PM',
      wednesday: '8:00 AM - 9:00 PM',
      thursday: '8:00 AM - 9:00 PM',
      friday: '8:00 AM - 9:00 PM',
      saturday: '9:00 AM - 9:00 PM',
      sunday: '11:00 AM - 6:00 PM'
    }
  },
  {
    id: 'c2r_009',
    name: 'UT Dallas Battery Recycling Program',
    address: '800 W Campbell Rd',
    city: 'Richardson',
    state: 'TX',
    zipCode: '75080',
    latitude: 32.9857,
    longitude: -96.7507,
    phone: '972-883-4111',
    website: 'https://risk-safety.utdallas.edu/environmental-programs/hazardous-waste/battery-recycling/',
    acceptsTypes: ['All types', 'Alkaline', 'NiCd', 'NiMH', 'Li-ion', 'Lead-acid'],
    verified: true,
    description: 'UT Dallas campus with 40+ collection containers across campus',
    hours: {
      monday: '8:00 AM - 5:00 PM',
      tuesday: '8:00 AM - 5:00 PM',
      wednesday: '8:00 AM - 5:00 PM',
      thursday: '8:00 AM - 5:00 PM',
      friday: '8:00 AM - 5:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    }
  },
  {
    id: 'c2r_010',
    name: 'RadioShack (Select Locations)',
    address: '6435 E Mockingbird Ln',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75214',
    latitude: 32.8198,
    longitude: -96.7567,
    phone: '214-823-8931',
    website: 'https://www.radioshack.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: false,
    description: 'Check with location for current participation in Call2Recycle',
    hours: {
      monday: '9:00 AM - 9:00 PM',
      tuesday: '9:00 AM - 9:00 PM',
      wednesday: '9:00 AM - 9:00 PM',
      thursday: '9:00 AM - 9:00 PM',
      friday: '9:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '12:00 PM - 6:00 PM'
    }
  },
  // Plano Locations
  {
    id: 'c2r_011',
    name: 'Best Buy - Plano',
    address: '700 W Park Blvd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75075',
    latitude: 33.0356,
    longitude: -96.8283,
    phone: '972-867-7000',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in Plano',
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_012',
    name: 'Home Depot - Plano',
    address: '1325 N Central Expy',
    city: 'Plano',
    state: 'TX',
    zipCode: '75074',
    latitude: 33.0228,
    longitude: -96.6996,
    phone: '972-596-4330',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program',
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 9:00 PM'
    }
  },
  // Frisco Locations
  {
    id: 'c2r_013',
    name: 'Best Buy - Frisco',
    address: '3070 Preston Rd',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75034',
    latitude: 33.1132,
    longitude: -96.8228,
    phone: '972-370-1100',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in Frisco',
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_014',
    name: 'Home Depot - Frisco',
    address: '10501 Lebanon Rd',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75035',
    latitude: 33.0988,
    longitude: -96.8071,
    phone: '972-335-9020',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program',
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 9:00 PM'
    }
  },
  // Allen Locations
  {
    id: 'c2r_015',
    name: 'Staples - Allen',
    address: '969 W McDermott Dr',
    city: 'Allen',
    state: 'TX',
    zipCode: '75013',
    latitude: 33.1142,
    longitude: -96.6901,
    phone: '972-390-8484',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'AA', 'AAA', '9V'],
    verified: true,
    description: 'Staples store participating in Call2Recycle program',
    hours: {
      monday: '8:00 AM - 8:00 PM',
      tuesday: '8:00 AM - 8:00 PM',
      wednesday: '8:00 AM - 8:00 PM',
      thursday: '8:00 AM - 8:00 PM',
      friday: '8:00 AM - 8:00 PM',
      saturday: '9:00 AM - 8:00 PM',
      sunday: '11:00 AM - 6:00 PM'
    }
  },
  {
    id: 'c2r_016',
    name: 'Target - Allen',
    address: '160 E Stacy Rd',
    city: 'Allen',
    state: 'TX',
    zipCode: '75002',
    latitude: 33.0954,
    longitude: -96.6718,
    phone: '972-305-1807',
    website: 'https://www.target.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: true,
    description: 'Target store with battery recycling program',
    hours: {
      monday: '8:00 AM - 11:00 PM',
      tuesday: '8:00 AM - 11:00 PM',
      wednesday: '8:00 AM - 11:00 PM',
      thursday: '8:00 AM - 11:00 PM',
      friday: '8:00 AM - 11:00 PM',
      saturday: '8:00 AM - 11:00 PM',
      sunday: '8:00 AM - 10:00 PM'
    }
  },
  // Denton Locations
  {
    id: 'c2r_017',
    name: 'Best Buy - Denton',
    address: '1208 Dallas Dr',
    city: 'Denton',
    state: 'TX',
    zipCode: '76205',
    latitude: 33.2076,
    longitude: -97.1355,
    phone: '940-384-2100',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in Denton',
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_018',
    name: 'UNT Battery Recycling Program',
    address: '1501 W Chestnut St',
    city: 'Denton',
    state: 'TX',
    zipCode: '76201',
    latitude: 33.2104,
    longitude: -97.1489,
    phone: '940-565-2969',
    website: 'https://ehs.unt.edu/facilities-management',
    acceptsTypes: ['All types', 'Alkaline', 'NiCd', 'NiMH', 'Li-ion', 'Lead-acid'],
    verified: true,
    description: 'University of North Texas campus with battery collection containers',
    hours: {
      monday: '8:00 AM - 5:00 PM',
      tuesday: '8:00 AM - 5:00 PM',
      wednesday: '8:00 AM - 5:00 PM',
      thursday: '8:00 AM - 5:00 PM',
      friday: '8:00 AM - 5:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    }
  },
  // North Dallas Locations
  {
    id: 'c2r_019',
    name: 'Best Buy - North Dallas/Preston',
    address: '12400 Park Central Dr',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75251',
    latitude: 32.9208,
    longitude: -96.7708,
    phone: '972-774-0123',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in North Dallas',
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 8:00 PM'
    }
  },
  {
    id: 'c2r_020',
    name: 'Home Depot - North Dallas',
    address: '8330 N Central Expy',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75206',
    latitude: 32.8694,
    longitude: -96.7725,
    phone: '214-691-9610',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program',
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 9:00 PM'
    }
  },
  // Richardson
  {
    id: 'c2r_021',
    name: 'Best Buy - Richardson',
    address: '101 W Spring Valley Rd',
    city: 'Richardson',
    state: 'TX',
    zipCode: '75081',
    latitude: 32.9409,
    longitude: -96.7362,
    phone: '972-234-8886',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in Richardson'
  },
  {
    id: 'c2r_022',
    name: 'Home Depot - Richardson',
    address: '2220 N Coit Rd',
    city: 'Richardson',
    state: 'TX',
    zipCode: '75080',
    latitude: 32.9771,
    longitude: -96.7684,
    phone: '972-690-9191',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program'
  },
  // Plano (additional)
  {
    id: 'c2r_023',
    name: 'Target - Plano Preston Road',
    address: '2401 Preston Rd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75093',
    latitude: 33.0253,
    longitude: -96.7930,
    phone: '972-985-8200',
    website: 'https://www.target.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: true,
    description: 'Target store with battery recycling program'
  },
  // Frisco (additional)
  {
    id: 'c2r_024',
    name: 'Staples - Frisco',
    address: '5225 Eldorado Pkwy',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75033',
    latitude: 33.1743,
    longitude: -96.8479,
    phone: '214-618-0405',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'AA', 'AAA', '9V'],
    verified: true,
    description: 'Staples store participating in Call2Recycle program'
  },
  // Allen (additional)
  {
    id: 'c2r_025',
    name: 'Home Depot - Allen',
    address: '710 W McDermott Dr',
    city: 'Allen',
    state: 'TX',
    zipCode: '75013',
    latitude: 33.1038,
    longitude: -96.6766,
    phone: '972-390-9400',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program'
  },
  // McKinney
  {
    id: 'c2r_026',
    name: 'Best Buy - McKinney',
    address: '1751 N Central Expy',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75070',
    latitude: 33.2181,
    longitude: -96.6382,
    phone: '972-548-2400',
    website: 'https://www.bestbuy.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline', 'Cell phone batteries'],
    verified: true,
    description: 'Best Buy Electronics Recycling in McKinney'
  },
  {
    id: 'c2r_027',
    name: 'Home Depot - McKinney',
    address: '252 E University Dr',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75069',
    latitude: 33.2199,
    longitude: -96.6168,
    phone: '972-548-9190',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Lead-acid'],
    verified: true,
    description: 'Home Depot with Call2Recycle program'
  },
  // Prosper
  {
    id: 'c2r_028',
    name: 'Walmart Supercenter - Prosper',
    address: '500 Richland Blvd',
    city: 'Prosper',
    state: 'TX',
    zipCode: '75078',
    latitude: 33.2394,
    longitude: -96.7986,
    phone: '972-347-9656',
    website: 'https://www.walmart.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion'],
    verified: true,
    description: 'Walmart Supercenter with battery recycling program'
  },
  {
    id: 'c2r_029',
    name: 'Lowes - Prosper',
    address: '261 Richland Blvd',
    city: 'Prosper',
    state: 'TX',
    zipCode: '75078',
    latitude: 33.2410,
    longitude: -96.7992,
    phone: '972-347-3073',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Lead-acid', 'Lithium-ion'],
    verified: true,
    description: 'Lowes hardware store with battery recycling'
  },
  // Plano (east)
  {
    id: 'c2r_030',
    name: 'Office Depot - Plano',
    address: '930 W Parker Rd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75075',
    latitude: 33.0408,
    longitude: -96.7186,
    phone: '972-881-5975',
    website: 'https://www.officedepot.com',
    acceptsTypes: ['Rechargeable', 'Lithium-ion', 'Alkaline'],
    verified: true,
    description: 'Office Depot location with battery recycling'
  },
  // ================= Additional User-specified Locations =================
  // McKinney, TX
  {
    id: 'c2r_031',
    name: 'Lowe\'s - McKinney (SH 121)',
    address: '8550 State Highway 121',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75070',
    latitude: 33.1440,
    longitude: -96.7080,
    phone: '972-908-3800',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_032',
    name: 'The Home Depot - McKinney (N Custer Rd)',
    address: '252 N Custer Rd',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75071',
    latitude: 33.2190,
    longitude: -96.7330,
    phone: '469-952-2436',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_033',
    name: 'uBreakiFix - McKinney',
    address: '1920 Eldorado Pkwy',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75069',
    latitude: 33.1690,
    longitude: -96.6340,
    phone: '214-548-5915',
    website: 'https://www.ubreakifix.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle drop-off (approx. coords)'
  },
  {
    id: 'c2r_034',
    name: 'Lowe\'s - McKinney (N Central Expy)',
    address: '2055 N Central Expy',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75070',
    latitude: 33.2000,
    longitude: -96.6420,
    phone: '972-547-2240',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_035',
    name: 'The Home Depot - McKinney (N Central Expy)',
    address: '1515 N Central Expy',
    city: 'McKinney',
    state: 'TX',
    zipCode: '75070',
    latitude: 33.2040,
    longitude: -96.6380,
    phone: '972-569-9994',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  // Allen, TX
  {
    id: 'c2r_036',
    name: 'Lowe\'s - Allen',
    address: '1010 W McDermott Dr',
    city: 'Allen',
    state: 'TX',
    zipCode: '75013',
    latitude: 33.1035,
    longitude: -96.6810,
    phone: '972-727-8776',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_037',
    name: 'Staples #1085 - Allen',
    address: '812 W McDermott Dr',
    city: 'Allen',
    state: 'TX',
    zipCode: '75013',
    latitude: 33.1037,
    longitude: -96.6802,
    phone: '972-747-0694',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'Single-Use Batteries'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_038',
    name: 'The Home Depot - Allen (W McDermott Dr)',
    address: '909 W McDermott Dr',
    city: 'Allen',
    state: 'TX',
    zipCode: '75013',
    latitude: 33.1030,
    longitude: -96.6890,
    phone: '972-359-0336',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  // Prosper, TX
  {
    id: 'c2r_039',
    name: 'Lowe\'s - Prosper (E University Dr)',
    address: '4301 E University Dr',
    city: 'Prosper',
    state: 'TX',
    zipCode: '75078',
    latitude: 33.2360,
    longitude: -96.7320,
    phone: '469-296-1261',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_040',
    name: 'The Home Depot - Prosper (W University Dr)',
    address: '4450 W University Dr',
    city: 'Prosper',
    state: 'TX',
    zipCode: '75078',
    latitude: 33.2355,
    longitude: -96.7935,
    phone: '469-296-1800',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  // Frisco, TX
  {
    id: 'c2r_041',
    name: 'Lowe\'s - Frisco (Preston Rd)',
    address: '3360 Preston Rd',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75034',
    latitude: 33.1170,
    longitude: -96.8060,
    phone: '972-731-8003',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_042',
    name: 'Staples #1102 - Frisco',
    address: '3333 Preston Rd',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75034',
    latitude: 33.1185,
    longitude: -96.8050,
    phone: '972-668-0701',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'Single-Use Batteries'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_043',
    name: 'City of Frisco Environmental Collection Center',
    address: '6616 Walnut St',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75033',
    latitude: 33.1470,
    longitude: -96.8380,
    phone: '972-292-5900',
    website: 'https://www.friscotexas.gov',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'Single-Use Batteries'],
    verified: true,
    description: 'Municipal collection center'
  },
  {
    id: 'c2r_044',
    name: 'The Home Depot - Frisco (Eldorado Pkwy)',
    address: '5995 Eldorado Pkwy',
    city: 'Frisco',
    state: 'TX',
    zipCode: '75033',
    latitude: 33.1765,
    longitude: -96.8700,
    phone: '469-633-0607',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  // Plano, TX (additional)
  {
    id: 'c2r_045',
    name: 'The Home Depot - Plano (SH 121)',
    address: '4600 State Hwy 121',
    city: 'Plano',
    state: 'TX',
    zipCode: '75024',
    latitude: 33.0865,
    longitude: -96.7870,
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_046',
    name: 'uBreakiFix - Plano',
    address: '1201 E Spring Creek Pkwy',
    city: 'Plano',
    state: 'TX',
    zipCode: '75074',
    latitude: 33.0560,
    longitude: -96.6935,
    phone: '972-422-5444',
    website: 'https://www.ubreakifix.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle drop-off (approx. coords)'
  },
  {
    id: 'c2r_047',
    name: 'Lowe\'s - Plano (N Central Expy)',
    address: '5001 N Central Expy',
    city: 'Plano',
    state: 'TX',
    zipCode: '75023',
    latitude: 33.0545,
    longitude: -96.7105,
    phone: '972-633-0424',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_048',
    name: 'Asurion Tech Repair & Solutions - Plano',
    address: '6205 Coit Rd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75024',
    latitude: 33.0540,
    longitude: -96.7700,
    phone: '469-829-2485',
    website: 'https://www.asurion.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner (approx. coords)'
  },
  {
    id: 'c2r_049',
    name: 'The Home Depot - Plano (W Parker Rd)',
    address: '1801 W Parker Rd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75023',
    latitude: 33.0412,
    longitude: -96.7395,
    phone: '972-599-3280',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_050',
    name: 'The Home Depot - Plano (N Central Expy)',
    address: '1224 N Central Expy',
    city: 'Plano',
    state: 'TX',
    zipCode: '75074',
    latitude: 33.0320,
    longitude: -96.7030,
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_051',
    name: 'The Home Depot - Plano (W Park Blvd)',
    address: '6200 W Park Blvd',
    city: 'Plano',
    state: 'TX',
    zipCode: '75093',
    latitude: 33.0250,
    longitude: -96.8250,
    phone: '972-735-9333',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Little Elm, TX
  {
    id: 'c2r_052',
    name: 'Lowe\'s - Little Elm',
    address: '2773 E Eldorado Pkwy',
    city: 'Little Elm',
    state: 'TX',
    zipCode: '75068',
    latitude: 33.1750,
    longitude: -96.8970,
    phone: '972-963-4032',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // The Colony, TX
  {
    id: 'c2r_053',
    name: 'The Home Depot - The Colony',
    address: '5321 State Highway 121',
    city: 'The Colony',
    state: 'TX',
    zipCode: '75056',
    latitude: 33.0730,
    longitude: -96.8560,
    phone: '469-384-3715',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Richardson, TX (additional)
  {
    id: 'c2r_054',
    name: 'Lowe\'s - Richardson',
    address: '501 S Plano Rd',
    city: 'Richardson',
    state: 'TX',
    zipCode: '75081',
    latitude: 32.9490,
    longitude: -96.6990,
    phone: '469-330-5720',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Murphy, TX
  {
    id: 'c2r_055',
    name: 'Lowe\'s - Murphy',
    address: '111 E FM 544',
    city: 'Murphy',
    state: 'TX',
    zipCode: '75094',
    latitude: 33.0100,
    longitude: -96.6130,
    phone: '972-509-8200',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Wylie, TX
  {
    id: 'c2r_056',
    name: 'The Home Depot - Wylie',
    address: '951 S Westgate Way',
    city: 'Wylie',
    state: 'TX',
    zipCode: '75098',
    latitude: 33.0005,
    longitude: -96.5520,
    phone: '972-429-4892',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Dallas, TX (additional)
  {
    id: 'c2r_057',
    name: 'Lowe\'s - North Dallas (Preston Rd)',
    address: '19210 Preston Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75252',
    latitude: 33.0100,
    longitude: -96.7990,
    phone: '972-769-0343',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_058',
    name: 'uBreakiFix - North Dallas',
    address: '5920 Belt Line Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75254',
    latitude: 32.9530,
    longitude: -96.8190,
    phone: '972-474-3374',
    website: 'https://www.ubreakifix.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle drop-off (approx. coords)'
  },
  // Dallas, TX (more)
  {
    id: 'c2r_059',
    name: 'Asurion Tech Repair & Solutions — Oak Lawn',
    address: '3406 Oak Lawn Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75219',
    latitude: 32.8094,
    longitude: -96.8090,
    phone: '469-872-0089',
    website: 'https://www.asurion.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_060',
    name: 'The Home Depot — Fort Worth Ave',
    address: '2610 Fort Worth Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75211',
    latitude: 32.7648,
    longitude: -96.8420,
    phone: '214-942-6658',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_061',
    name: 'Lowe’s — Lemmon Ave',
    address: '6011 Lemmon Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75209',
    latitude: 32.8313,
    longitude: -96.8255,
    phone: '214-259-0021',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_062',
    name: 'The Home Depot — Lemmon Ave',
    address: '6110 Lemmon Ave',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75209',
    latitude: 32.8340,
    longitude: -96.8250,
    phone: '214-654-9939',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_063',
    name: 'Milwaukee Factory Service Center — Dallas',
    address: '1625 W Mockingbird Ln',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75235',
    latitude: 32.8245,
    longitude: -96.8586,
    phone: '972-870-0060',
    website: 'https://www.milwaukeetool.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Factory service center'
  },
  {
    id: 'c2r_064',
    name: 'Lowe’s — Chalk Hill Rd',
    address: '1710 Chalk Hill Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75212',
    latitude: 32.7735,
    longitude: -96.9010,
    phone: '214-257-1406',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_065',
    name: 'The Home Depot — Garland Rd',
    address: '11255 Garland Rd Ste 300',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75218',
    latitude: 32.8383,
    longitude: -96.6905,
    phone: '214-328-1909',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_066',
    name: 'Lowe’s — NW Hwy',
    address: '11333 E Northwest Hwy',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75238',
    latitude: 32.8667,
    longitude: -96.6956,
    phone: '972-246-1447',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_067',
    name: 'Staples #1127 — Preston Rd',
    address: '11700 Preston Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75230',
    latitude: 32.9124,
    longitude: -96.8045,
    phone: '214-696-0675',
    website: 'https://www.staples.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'Single-Use Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_068',
    name: 'The Home Depot — Forest Central',
    address: '11682 Forest Central Dr',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75243',
    latitude: 32.9105,
    longitude: -96.7470,
    phone: '214-343-1324',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_069',
    name: 'Lowe’s — Inwood Rd',
    address: '11920 Inwood Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75244',
    latitude: 32.9150,
    longitude: -96.8210,
    phone: '972-503-6690',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_070',
    name: 'The Home Depot — Wheatland Rd',
    address: '2901 W Wheatland Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75237',
    latitude: 32.6466,
    longitude: -96.8753,
    phone: '972-709-3634',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_071',
    name: 'Lowe’s — S Hampton Rd',
    address: '8520 S Hampton Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75232',
    latitude: 32.6480,
    longitude: -96.8570,
    phone: '972-228-2880',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_072',
    name: 'Dallas County HCCC',
    address: '11234 Plano Rd',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75243',
    latitude: 32.9254,
    longitude: -96.7732,
    phone: '214-553-1765',
    website: 'https://dallas.gov',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'County household chemical collection center'
  },
  // Grand Prairie, TX
  {
    id: 'c2r_073',
    name: 'Grand Prairie Landfill',
    address: '1102 MacArthur Blvd',
    city: 'Grand Prairie',
    state: 'TX',
    zipCode: '75050',
    latitude: 32.7760,
    longitude: -97.0175,
    phone: '972-237-4555',
    website: 'https://www.gptx.org',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Municipal facility'
  },
  {
    id: 'c2r_074',
    name: 'The Home Depot — Grand Prairie',
    address: '3850 S Carrier Pkwy',
    city: 'Grand Prairie',
    state: 'TX',
    zipCode: '75052',
    latitude: 32.6750,
    longitude: -97.0080,
    phone: '972-237-0254',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_075',
    name: 'uBreakiFix — Grand Prairie',
    address: '3154 State Hwy 161 #610',
    city: 'Grand Prairie',
    state: 'TX',
    zipCode: '75052',
    latitude: 32.6825,
    longitude: -97.0095,
    phone: '469-660-1555',
    website: 'https://www.ubreakifix.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Call2Recycle drop-off'
  },
  // Mesquite, TX
  {
    id: 'c2r_076',
    name: 'The Home Depot — Mesquite',
    address: '18855 Interstate 635',
    city: 'Mesquite',
    state: 'TX',
    zipCode: '75150',
    latitude: 32.8190,
    longitude: -96.6315,
    phone: '972-682-6294',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_077',
    name: 'Lowe’s — Mesquite',
    address: '4444 N Galloway Ave',
    city: 'Mesquite',
    state: 'TX',
    zipCode: '75150',
    latitude: 32.8252,
    longitude: -96.6150,
    phone: '972-613-6204',
    website: 'https://www.lowes.com',
    acceptsTypes: ['Rechargeable', 'Cellphones', 'High-Energy Batteries'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Balch Springs, TX
  {
    id: 'c2r_078',
    name: 'The Home Depot — Balch Springs',
    address: '12005 Elam Rd',
    city: 'Balch Springs',
    state: 'TX',
    zipCode: '75180',
    latitude: 32.7092,
    longitude: -96.6098,
    phone: '972-913-9491',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Irving, TX
  {
    id: 'c2r_079',
    name: 'The Home Depot — Irving (W Irving Blvd)',
    address: '3200 W Irving Blvd',
    city: 'Irving',
    state: 'TX',
    zipCode: '75061',
    latitude: 32.8132,
    longitude: -96.9732,
    phone: '972-513-2404',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  {
    id: 'c2r_080',
    name: 'The Home Depot — Irving (Home Depot Rd)',
    address: '8555 Home Depot Rd',
    city: 'Irving',
    state: 'TX',
    zipCode: '75063',
    latitude: 32.9190,
    longitude: -97.0025,
    phone: '972-506-3006',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Carrollton, TX
  {
    id: 'c2r_081',
    name: 'DeWalt Factory Service Center — Carrollton',
    address: '1300 N Interstate 35E',
    city: 'Carrollton',
    state: 'TX',
    zipCode: '75006',
    latitude: 32.9645,
    longitude: -96.9138,
    phone: '972-446-2996',
    website: 'https://www.dewalt.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Factory service center'
  },
  {
    id: 'c2r_082',
    name: 'The Home Depot — Carrollton',
    address: '2011 Keller Springs Rd',
    city: 'Carrollton',
    state: 'TX',
    zipCode: '75006',
    latitude: 32.9711,
    longitude: -96.8978,
    phone: '972-242-8437',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Cedar Hill, TX
  {
    id: 'c2r_083',
    name: 'The Home Depot — Cedar Hill',
    address: '373 E FM 1382',
    city: 'Cedar Hill',
    state: 'TX',
    zipCode: '75104',
    latitude: 32.6060,
    longitude: -96.9460,
    phone: '972-299-9394',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Lancaster, TX
  {
    id: 'c2r_084',
    name: 'The Home Depot — Lancaster',
    address: '500 N Interstate 35E',
    city: 'Lancaster',
    state: 'TX',
    zipCode: '75146',
    latitude: 32.5910,
    longitude: -96.7825,
    phone: '972-223-4929',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Garland, TX (additional)
  {
    id: 'c2r_085',
    name: 'The Home Depot — Garland (N Jupiter Rd)',
    address: '2140 N Jupiter Rd',
    city: 'Garland',
    state: 'TX',
    zipCode: '75044',
    latitude: 32.9435,
    longitude: -96.6815,
    phone: '972-496-5292',
    website: 'https://www.homedepot.com',
    acceptsTypes: ['Rechargeable'],
    verified: true,
    description: 'Call2Recycle partner'
  },
  // Richardson Lowe's already added as c2r_054
  // Wilmer, TX
  {
    id: 'c2r_086',
    name: 'Makita Factory Service Center — Wilmer',
    address: '910 E Pleasant Run Rd',
    city: 'Wilmer',
    state: 'TX',
    zipCode: '75172',
    latitude: 32.5995,
    longitude: -96.6650,
    phone: '972-243-1150',
    website: 'https://www.makitatools.com',
    acceptsTypes: ['Rechargeable', 'Cellphones'],
    verified: true,
    description: 'Factory service center'
  }
]

// All Dallas area ZIP codes (100 mile radius)
export const dallasZipCodes = [
  // Dallas City (752xx)
  '75201', '75202', '75203', '75204', '75205', '75206', '75207', '75208', '75209',
  '75210', '75211', '75212', '75214', '75215', '75216', '75217', '75218', '75219',
  '75220', '75221', '75222', '75223', '75224', '75225', '75226', '75227', '75228', '75229', '75230',
  '75231', '75232', '75233', '75234', '75235', '75236', '75237', '75238', '75239', '75240',
  '75241', '75242', '75243', '75244', '75246', '75247', '75248', '75249', '75250', '75251', '75252',
  '75253', '75254', '75260', '75261', '75262', '75263', '75264', '75265', '75266', '75267',
  '75270', '75275', '75277', '75283', '75284', '75285', '75287', '75312', '75313', '75315',
  '75320', '75326', '75339', '75342', '75354', '75355', '75356', '75357', '75358', '75359',
  '75360', '75367', '75368', '75370', '75371', '75372', '75373', '75374', '75376', '75378',
  '75379', '75380', '75381', '75382', '75389', '75390', '75391', '75393', '75394', '75395',
  '75397', '75398',
  // Garland, Mesquite, Richardson, etc. (750xx)
  '75001', '75002', '75006', '75007', '75009', '75010', '75014', '75015', '75019', '75020',
  '75023', '75024', '75025', '75026', '75028', '75032', '75033', '75034', '75035', '75038',
  '75039', '75040', '75041', '75042', '75043', '75044', '75048', '75050', '75051', '75052',
  '75054', '75056', '75057', '75060', '75061', '75062', '75063', '75065', '75067', '75068',
  '75069', '75070', '75071', '75074', '75075', '75076', '75077', '75078', '75080', '75081',
  '75082', '75083', '75085', '75086', '75087', '75088', '75089', '75090', '75091', '75092',
  '75093', '75094', '75098', '75099',
  // Fort Worth & Surrounding (760xx, 761xx, 762xx)
  '76001', '76002', '76003', '76004', '76005', '76006', '76007', '76008', '76010', '76011',
  '76012', '76013', '76014', '76015', '76016', '76017', '76018', '76019', '76020', '76021',
  '76022', '76023', '76028', '76031', '76033', '76034', '76035', '76036', '76039', '76040',
  '76051', '76052', '76053', '76054', '76060', '76061', '76062', '76063', '76064', '76065',
  '76066', '76067', '76070', '76071', '76073', '76077', '76078', '76082', '76085', '76086',
  '76087', '76088', '76092', '76093', '76094', '76095', '76096', '76097', '76098', '76099',
  '76101', '76102', '76103', '76104', '76105', '76106', '76107', '76108', '76109', '76110',
  '76111', '76112', '76113', '76114', '76115', '76116', '76117', '76118', '76119', '76120',
  '76123', '76126', '76127', '76131', '76132', '76133', '76134', '76135', '76137', '76140',
  '76148', '76155', '76161', '76162', '76163', '76164', '76166', '76177', '76179', '76180',
  '76181', '76182', '76185', '76191', '76192', '76193', '76195', '76196', '76197', '76198', '76199',
  '76201', '76202', '76205', '76207', '76208', '76209', '76210', '76226', '76227', '76244',
  '76247', '76248', '76249', '76258', '76262', '76265', '76266', '76270', '76273',
  // Arlington, Grand Prairie, Irving, Plano (750xx, 7509x, 7501x, 7506x)
  '75011', '75017', '75030', '75053', '75064', '75104', '75109', '75115', '75116', '75119',
  '75126', '75134', '75137', '75138', '75141', '75146', '75149', '75150', '75152', '75159',
  '75160', '75161', '75165', '75169', '75172', '75173', '75180', '75181',
  '75182', '75185', '75189',
  // Other Dallas Metro cities within 100 miles
  '75072', '75073', '75075', '75090', '75103', '75114', '75140', '75147', '75158', '75166',
  '75167', '75174', '75178', '75187', '76009', '76087', '76205', '76210', '76262', '76265'
]

/**
 * Find locations near a given ZIP code or coordinates
 */
// Dallas center coordinates
const DALLAS_CENTER = { lat: 32.7767, lng: -96.7970 }
const RADIUS_MILES = 100

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3958.8 // Earth radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

export function findLocationsNear(zipCode?: string, lat?: number, lng?: number): Call2RecycleLocation[] {
  // If searching by Dallas area zip code, return all locations
  if (zipCode && dallasZipCodes.includes(zipCode)) {
    return dallasCall2RecycleLocations
  }
  
  // If searching by coordinates, check if within 100 miles of Dallas center
  if (lat && lng) {
    const distance = calculateDistance(DALLAS_CENTER.lat, DALLAS_CENTER.lng, lat, lng)
    if (distance <= RADIUS_MILES) {
      // Return all locations if within 100 miles of Dallas
      return dallasCall2RecycleLocations
    }
    // Filter by actual distance if query is outside Dallas metro
    return dallasCall2RecycleLocations.filter(loc => {
      const locDistance = calculateDistance(lat, lng, loc.latitude, loc.longitude)
      return locDistance <= RADIUS_MILES
    })
  }
  
  // Default: return all Dallas area locations
  return dallasCall2RecycleLocations
}

