import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import project9 from "@/assets/project-9.jpg";
import project10 from "@/assets/project-10.jpg";
import project11 from "@/assets/project-11.jpg";
import project12 from "@/assets/project-12.jpg";

export interface Project {
  id: string;
  img: string;
  gallery: string[];
  title: string;
  category: "Construction" | "Electrical" | "Solar";
  location: string;
  duration: string;
  description: string;
  highlights: string[];
}

export const allProjects: Project[] = [
  {
    id: "residential-villa",
    img: project1,
    gallery: [project1, project7, project8],
    title: "Luxury Residential Villa",
    category: "Construction",
    location: "Vastrapur, Ahmedabad",
    duration: "8 months",
    description: "Complete construction of a 4BHK luxury villa with modern architecture, Italian marble flooring, modular kitchen, and landscaped garden. The project included foundation work, structural design, interior finishing, and exterior landscaping.",
    highlights: ["4BHK with 3200 sq.ft area", "Italian marble & teak wood finishing", "Landscaped garden with patio", "Smart home wiring pre-installed"],
  },
  {
    id: "electrical-panel",
    img: project2,
    gallery: [project2, project9, project12],
    title: "Industrial Electrical Panel",
    category: "Electrical",
    location: "GIDC, Vatva",
    duration: "3 weeks",
    description: "Complete electrical panel board installation for a manufacturing unit with 500KVA capacity. Includes main distribution panel, motor control centers, and automated fault detection system.",
    highlights: ["500KVA power capacity", "Automated fault detection", "ISI-certified components", "24/7 monitoring system"],
  },
  {
    id: "commercial-solar",
    img: project3,
    gallery: [project3, project10, project6],
    title: "Commercial Solar Farm",
    category: "Solar",
    location: "Sanand Industrial Area",
    duration: "6 weeks",
    description: "100KW rooftop solar installation for a commercial warehouse. The project includes mono-crystalline panels, string inverters, and net metering setup with government subsidy assistance.",
    highlights: ["100KW rooftop system", "₹4.5 lakh monthly savings", "25-year panel warranty", "Net metering approved"],
  },
  {
    id: "commercial-building",
    img: project4,
    gallery: [project4, project1, project11],
    title: "Commercial Office Building",
    category: "Construction",
    location: "SG Highway, Ahmedabad",
    duration: "14 months",
    description: "G+4 commercial building construction with retail space on ground floor and office spaces above. Features include earthquake-resistant structure, centralized AC, and modern elevator installation.",
    highlights: ["G+4 storey building", "Earthquake-resistant design", "Centralized AC system", "2 high-speed elevators"],
  },
  {
    id: "factory-electrical",
    img: project5,
    gallery: [project5, project9, project2],
    title: "Factory Electrical Setup",
    category: "Electrical",
    location: "Naroda Industrial Estate",
    duration: "5 weeks",
    description: "Complete electrical infrastructure for a 20,000 sq.ft factory including HT/LT panels, cable trays, motor connections, lighting, and earthing system with safety compliance certification.",
    highlights: ["20,000 sq.ft coverage", "HT/LT panel installation", "Complete earthing system", "Safety compliance certified"],
  },
  {
    id: "home-solar",
    img: project6,
    gallery: [project6, project10, project3],
    title: "Residential Solar System",
    category: "Solar",
    location: "Bopal, Ahmedabad",
    duration: "4 days",
    description: "5KW on-grid solar system for a 3BHK home. Includes 12 monocrystalline panels, Growatt inverter, net metering, and mobile app monitoring. Customer saves ₹3000/month on electricity.",
    highlights: ["5KW on-grid system", "12 monocrystalline panels", "Mobile app monitoring", "₹3000 monthly savings"],
  },
  {
    id: "villa-construction",
    img: project7,
    gallery: [project7, project8, project11],
    title: "Modern Duplex Construction",
    category: "Construction",
    location: "Thaltej, Ahmedabad",
    duration: "10 months",
    description: "4BHK duplex bungalow with contemporary design, double-height living room, home theater room, and rooftop terrace with garden. Premium vitrified tiles and POP ceiling throughout.",
    highlights: ["4BHK duplex bungalow", "Double-height living room", "Home theater room", "Rooftop terrace garden"],
  },
  {
    id: "bathroom-renovation",
    img: project8,
    gallery: [project8, project11, project7],
    title: "Premium Bathroom Renovation",
    category: "Construction",
    location: "Navrangpura, Ahmedabad",
    duration: "2 weeks",
    description: "Complete bathroom renovation with Italian tiles, rain shower, modern vanity, concealed plumbing, and LED profile lighting. Waterproofing and anti-skid flooring included.",
    highlights: ["Italian tiles & fixtures", "Concealed plumbing", "LED profile lighting", "Complete waterproofing"],
  },
  {
    id: "panel-installation",
    img: project9,
    gallery: [project9, project5, project12],
    title: "Distribution Panel Setup",
    category: "Electrical",
    location: "Phase-2, GIDC Vatva",
    duration: "10 days",
    description: "Main distribution board and sub-panel installation for a packaging factory. Includes automatic changeover, power factor correction panel, and energy monitoring system.",
    highlights: ["Automatic changeover", "Power factor correction", "Energy monitoring", "Overload protection"],
  },
  {
    id: "commercial-solar-rooftop",
    img: project10,
    gallery: [project10, project3, project6],
    title: "50KW Office Solar System",
    category: "Solar",
    location: "Prahlad Nagar, Ahmedabad",
    duration: "3 weeks",
    description: "50KW solar rooftop system for a corporate office building. Bifacial panels with micro-inverters for maximum efficiency. Includes real-time generation monitoring dashboard.",
    highlights: ["50KW bifacial panels", "Micro-inverter technology", "Real-time dashboard", "40% electricity savings"],
  },
  {
    id: "kitchen-renovation",
    img: project11,
    gallery: [project11, project8, project7],
    title: "Modular Kitchen Design",
    category: "Construction",
    location: "Satellite, Ahmedabad",
    duration: "3 weeks",
    description: "L-shaped modular kitchen with Hettich fittings, quartz countertop, chimney, built-in appliances, and under-cabinet LED lighting. Includes electrical points for all appliances.",
    highlights: ["L-shaped modular design", "Quartz countertop", "Hettich premium fittings", "Built-in appliances"],
  },
  {
    id: "outdoor-lighting",
    img: project12,
    gallery: [project12, project5, project9],
    title: "Commercial Outdoor Lighting",
    category: "Electrical",
    location: "CG Road, Ahmedabad",
    duration: "1 week",
    description: "Exterior LED lighting design and installation for a commercial complex entrance. Includes facade lighting, pathway lights, security flood lights, and automated timer system.",
    highlights: ["LED facade lighting", "Pathway illumination", "Security flood lights", "Automated timer system"],
  },
];
