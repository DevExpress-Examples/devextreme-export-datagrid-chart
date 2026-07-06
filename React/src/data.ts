export interface Employee {
  ID: number;
  FirstName: string;
  LastName: string;
  Position: string;
  State: string;
  City: string;
}

export interface StateData {
  state: string;
  year1998: number;
  year2001: number;
  year2004: number;
}

export const employees: Employee[] = [
  {
    ID: 1,
    FirstName: 'John',
    LastName: 'Heart',
    Position: 'CEO',
    State: 'California',
    City: 'Los Angeles',
  },
  {
    ID: 2,
    FirstName: 'Olivia',
    LastName: 'Peyton',
    Position: 'Sales Assistant',
    State: 'California',
    City: 'Los Angeles',
  },
  {
    ID: 3,
    FirstName: 'Robert',
    LastName: 'Reagan',
    Position: 'CMO',
    State: 'Arkansas',
    City: 'Bentonville',
  },
  {
    ID: 4,
    FirstName: 'Greta',
    LastName: 'Sims',
    Position: 'HR Manager',
    State: 'Georgia',
    City: 'Atlanta',
  },
  {
    ID: 5,
    FirstName: 'Brett',
    LastName: 'Wade',
    Position: 'IT Manager',
    State: 'Idaho',
    City: 'Boise',
  },
  {
    ID: 6,
    FirstName: 'Sandra',
    LastName: 'Johnson',
    Position: 'Controller',
    State: 'Utah',
    City: 'Beaver',
  },
  {
    ID: 7,
    FirstName: 'Kevin',
    LastName: 'Carter',
    Position: 'Shipping Manager',
    State: 'California',
    City: 'San Diego',
  },
  {
    ID: 8,
    FirstName: 'Cynthia',
    LastName: 'Stanwick',
    Position: 'HR Assistant',
    State: 'Arkansas',
    City: 'Little Rock',
  },
  {
    ID: 9,
    FirstName: 'Kent',
    LastName: 'Samuelson',
    Position: 'Ombudsman',
    State: 'Missouri',
    City: 'St. Louis',
  },
  {
    ID: 10,
    FirstName: 'Taylor',
    LastName: 'Riley',
    Position: 'Network Admin',
    State: 'California',
    City: 'San Jose',
  },
];

export const chartDataSource: StateData[] = [
  {
    state: 'Illinois',
    year1998: 423.721,
    year2001: 476.851,
    year2004: 528.904,
  },
  {
    state: 'Indiana',
    year1998: 178.719,
    year2001: 195.769,
    year2004: 227.271,
  },
  {
    state: 'Michigan',
    year1998: 308.845,
    year2001: 335.793,
    year2004: 372.576,
  },
  {
    state: 'Ohio',
    year1998: 348.555,
    year2001: 374.771,
    year2004: 418.258,
  },
  {
    state: 'Wisconsin',
    year1998: 160.274,
    year2001: 182.373,
    year2004: 211.727,
  },
];
