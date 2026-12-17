export const systems = [
  {id:"switches",name:"Switchers\nand panels",intro:"Modern and technology\nsolutions",copy:"Bring lighting, room temperature and everyday scenes together on one wall panel.",video:true},
  {id:"lighting",name:"Lighting control",intro:"Your personal asset just\none click",copy:"Adjust individual lights or bring the whole room into an evening scene with one touch.",video:true},
  {id:"heat",name:"Heating\nfloor",intro:"WE INNOVATE",copy:"Choose a comfortable floor temperature for each room and schedule warmth around your day.",video:true},
  {id:"cinema",name:"Cinema",intro:"Individual projects from\ndesign until realizate",copy:"A private screening room with coordinated lighting, sound and seating. Start the film and let the lights fade.",video:true},
  {id:"security",name:"Security",intro:"SYSTEMS OF LIGHT",copy:"Check entrances and outdoor spaces from one place, with night vision and motion alerts.",video:true},
  {id:"water",name:"Water leaks\nprotect",intro:"Smart house",copy:"Sensors near appliances and plumbing detect leaks and trigger a shut-off before water spreads.",video:false},
  {id:"supply",name:"Electrical\nautomation panel",intro:"Smart house",copy:"A central cabinet connects the electrical circuits, controls and sensors behind each room.",video:false},
];
export const cards = [
  {id:"panels",detail:0,tag:"Service"},
  {id:"water",detail:5,tag:"Smart house"},
  {id:"camera",detail:4,tag:"Smart house"},
];
export const cases = [
  {id:"evening",name:"Fire place\nEvening",tag:"System",copy:"Warm perimeter lighting brings out the natural stone and draws attention to the fireplace."},
  {id:"theater",name:"Home\nCinema",tag:"Service",copy:"One scene lowers the ambient light and brings the screen and sound system to life."},
  {id:"romantic",name:"Romantic\nEvening",tag:"System",copy:"A soft, low-light setting connects the dining area with the rest of the home."},
  {id:"exclusive",name:"Exclusive\nCinema",tag:"Service",copy:"A dedicated home theater with acoustic finishes, recessed lighting and individual recliners."},
  {id:"warm",name:"Fire place\nEvening",tag:"System",copy:"A night setting uses warm light along the kitchen wall and recessed cabinet lighting."},
];
export type Detail = {id:string;name:string;copy:string};
export const background = (id:string)=>({backgroundImage:"url(/media/"+id+".webp)"});
