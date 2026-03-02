
export interface Bike {
  id: string;
  name: string;
  price: string;
  year: string;
  km: string;
  image: string;
  whatsappLink?: string;
}

export const inventory: Bike[] = [
  {
    id: '1',
    name: 'Honda Activa 6G',
    price: '₹55,000',
    year: '2021',
    km: '12,000 km',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/p/25388747160735867/110750261624874'
  },
  {
    id: '2',
    name: 'Bajaj Pulsar 150',
    price: '₹65,000',
    year: '2020',
    km: '18,500 km',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/p/25308494918819079/110750261624874'
  },
  {
    id: '3',
    name: 'Royal Enfield Classic 350',
    price: '₹1,45,000',
    year: '2019',
    km: '22,000 km',
    image: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/p/25152711257763930/110750261624874'
  },
  {
    id: '4',
    name: 'TVS Apache RTR 160',
    price: '₹72,000',
    year: '2022',
    km: '8,000 km',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/p/25487228417634635/110750261624874'
  },
  {
    id: '5',
    name: 'Yamaha FZ-S',
    price: '₹80,000',
    year: '2021',
    km: '15,000 km',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/p/33016784467968606/110750261624874'
  },
  {
    id: '6',
    name: 'Hero Splendor Plus',
    price: '₹45,000',
    year: '2020',
    km: '25,000 km',
    image: 'https://images.unsplash.com/photo-1502744688674-c619d158e349?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    whatsappLink: 'https://wa.me/916289176023'
  }
];
