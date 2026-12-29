import { Player, Team } from '../types/auction'

export const initialPlayers: Player[] = [
  { id: '1', name: 'Rohaan', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '2', name: 'Dhiru', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '3', name: 'Devam', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '4', name: 'Rohit', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '5', name: 'Dhaval', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '6', name: 'Akshat', type: 'Bowling All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '7', name: 'Prem', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '8', name: 'Ansh', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '9', name: 'Sahil', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '10', name: 'Meet', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '11', name: 'Deepak Budhrani', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '12', name: 'Yash K', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '13', name: 'Arnish', type: 'Bowler', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '14', name: 'Makarand', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '15', name: 'Hitesh Kalwani', type: 'Bowling All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '16', name: 'Trushang Bhatt', type: 'Bowling All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '17', name: 'Mitesh Trivedi', type: 'Bowler', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '18', name: 'Dilesh Maru', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '19', name: 'Umang', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '20', name: 'Pratik', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '21', name: 'Kishan', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '22', name: 'Parth', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '23', name: 'Ancel', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '24', name: 'Jatin Trivedi', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '25', name: 'Sunny', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '26', name: 'Raju', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '27', name: 'Aryan', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '28', name: 'Bavish', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '29', name: 'Frank', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '30', name: 'Dev', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '31', name: 'Ashish', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '32', name: 'Vignesh', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '33', name: 'Mahesh', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '34', name: 'Sanket', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '35', name: 'Tamish', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '36', name: 'Nikhil Satra', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '37', name: 'Nitish Sharma', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '38', name: 'Aman', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '39', name: 'Ronak', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '40', name: 'Akkshit', type: 'Batter', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '41', name: 'Hem', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '42', name: 'Harshit', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '43', name: 'Hemang', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '44', name: 'Kaif', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
  { id: '45', name: 'Vedant', type: 'All-rounder', basePrice: 20, currentBid: 20, image: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png', status: 'available' },
];




export const initialTeams: Team[] = [
  {
    id: '1',
    name: 'Team Hitesh',
    budget: 2000,
    playersBought: 0,
    players: []
  },
  {
    id: '2',
    name: 'Team Rohan',
    budget: 2000,
    playersBought: 0,
    players: []
  },
  {
    id: '3',
    name: 'Team Ankit',
    budget: 2000,
    playersBought: 0,
    players: []
  },
  {
    id: '4',
    name: 'Team Trushang',
    budget: 2000,
    playersBought: 0,
    players: []
  },
  {
    id: '5',
    name: 'Team Arnish',
    budget: 2000,
    playersBought: 0,
    players: []
  },
  
]

