// Staff names, roles and portraits from https://whalelogistics.au/team/
type Department = {
  id: string
  name: string
  people: [name: string, role: string, portrait: string][]
}

export const managingDirector = {
  name: 'Ryan Cummings',
  role: 'Managing Director',
  portrait: '/images/ryan.webp',
  introduction:
    'From Operations Clerk to Managing Director, Ryan has built his career around strong relationships and a clear ambition: to create a freight forwarder people want to work with, and work for.',
  biography: [
    'Ryan brings decades of freight forwarding experience across operations and sales, working with both local and multinational companies. His career has taken him across Australia, Europe, America and Asia, building lasting partnerships with customers and industry stakeholders.',
    'He founded Whale Logistics Australia in Sydney in 2015. Today, he leads the business with the same ambition: to build a respected Australian brand, bring great people together and earn the trust of the customers who rely on Whale to move their freight.',
  ],
}

export const departments: Department[] = [
  {
    id: 'executive',
    name: 'Executive Team',
    people: [
      ['Adam Degnan', 'General Manager', 'adam-degnan.jpg'],
      ['Chris Toro', 'Commercial Manager', 'chris-toro.jpg'],
      [
        'Brian Somerville',
        'Operations Manager and Licensed Customs Broker',
        'brian-somerville.jpg',
      ],
      ['Natasha McKenna', 'Executive Assistant', 'natasha-mckenna.jpg'],
    ],
  },
  {
    id: 'customer-service',
    name: 'Sales And Customer Service',
    people: [
      ['Shaun Azzopardi', 'National Customer Service Manager', 'shaun-azzopardi.jpg'],
      ['Shannon Lawson', 'Key Account Manager', 'shannon-lawson.jpg'],
      ['Walter Rover', 'Key Account Manager', 'walter-rover.jpg'],
      ['Amy Edelmann', 'Key Account Manager', 'amy-edelmann.jpg'],
      ['Keith White', 'Key Account Manager', 'keith-white.jpg'],
      ['Joel Wyner', 'Key Account Manager', 'joel-wyner.jpg'],
      ['Chelsea Stiedl', 'Key Account Manager', 'chelsea-stiedl.jpg'],
      ['Louie Drossos', 'Transport Coordinator', 'louie-drossos.jpg'],
      ['David Cummings', 'Transport Coordinator', 'david-cummings.jpg'],
    ],
  },
  {
    id: 'international',
    name: 'International Customer Service',
    people: [
      ['Julia Schwingel', 'International Customer Service Manager', 'julia-schwingel.jpg'],
      ['Thais Schwingel', 'Corporate Services Manager', 'thais-schwingel.jpg'],
      ['Mei Rosendo', 'International Bookings Officer', 'mei-rosendo.jpg'],
    ],
  },
  {
    id: 'customs',
    name: 'Customs',
    people: [
      ['Luke McKinnon', 'Customs Manager', 'luke-mckinnon.jpg'],
      ['Laurence Cush', 'Customs Broker', 'laurence-cush.png'],
    ],
  },
  {
    id: 'marine',
    name: 'Marine Logistics',
    people: [['Lachmini Daehler', 'Marine Logistics Manager', 'lachmini-daehler.jpg']],
  },
  {
    id: 'systems',
    name: 'Business Systems',
    people: [['Philip Lam', 'IT Manager', 'philip-lam.jpg']],
  },
  {
    id: 'innovation',
    name: 'Innovation',
    people: [
      ['Kye Phillips', 'Head of Innovation', 'kye-phillips.jpg'],
      ['Kai Pham', 'Software Engineer', 'kai-pham.jpg'],
      ['Tri Huy Ngo', 'ICT Business Analyst', 'tri-huy-ngo.jpg'],
      ['Ford Phan', 'Analytics Engineer', 'ford-phan.jpg'],
      ['Minh Chu', 'Full Stack Developer', 'minh-chu.png'],
      ['Alex Wang', 'Full Stack Developer', 'alex-wang.png'],
      ['Elijah Arcedera', 'Full Stack Developer', 'elijah-arcedera.png'],
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    people: [['Anas Ali Chaudry', 'Finance', 'anas-ali-chaudry.jpg']],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    people: [
      ['Kat Inductivo', 'Head of Marketing', 'kat-inductivo.jpg'],
      ['Charlene Gunawan', 'Marketing Specialist and Coordinator', 'charlene-gunawan.jpg'],
    ],
  },
]
